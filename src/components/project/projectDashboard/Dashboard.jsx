import { useEffect, useMemo, useState, useCallback } from "react";
import PropTypes from "prop-types";
import { Line, Doughnut } from "react-chartjs-2";
import "chart.js/auto";
import { AiOutlineArrowUp } from "react-icons/ai";
import { FiCheck, FiPlus, FiTrash2, FiUsers, FiActivity } from "react-icons/fi";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import { useTheme } from "../../../context/ThemeContext";
import { projectsAPI, teamsAPI, todosAPI } from "../../../services/api";

/* ──────────────────────────────────────────────────────────── */
/*  helpers                                                    */
/* ──────────────────────────────────────────────────────────── */

const hexToRgb = (hex) => {
  const h = (hex || "#0098F1").replace("#", "");
  return [
    parseInt(h.slice(0, 2), 16) || 0,
    parseInt(h.slice(2, 4), 16) || 0,
    parseInt(h.slice(4, 6), 16) || 0,
  ].join(", ");
};

const avatarFor = (name, image, primary) => {
  if (image) return image;
  const hex = (primary || "#0098F1").replace("#", "");
  return `https://ui-avatars.com/api/?background=f1f5f9&color=${hex}&name=${encodeURIComponent(
    name || "?"
  )}`;
};

const computeProgress = (start, end) => {
  if (!start || !end) return 0;
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  if (!Number.isFinite(s) || !Number.isFinite(e) || e <= s) return 0;
  const pct = ((Date.now() - s) / (e - s)) * 100;
  return Math.max(0, Math.min(100, Math.round(pct)));
};

/* ──────────────────────────────────────────────────────────── */
/*  Dashboard                                                  */
/* ──────────────────────────────────────────────────────────── */

const Dashboard = () => {
  const { themes, theme } = useTheme();
  const palette = {
    primary:      themes?.[theme]?.primary      || "#0098F1",
    primaryHover: themes?.[theme]?.primaryHover || "#0077c2",
    primarySoft:  themes?.[theme]?.primarySoft  || "rgba(0,152,241,.08)",
    primaryBorder:themes?.[theme]?.primaryBorder|| "rgba(0,152,241,.28)",
    primaryRing:  themes?.[theme]?.primaryRing  || "rgba(0,152,241,.18)",
  };
  const primaryRgb = hexToRgb(palette.primary);

  /* ---------- data ---------- */
  const [projects, setProjects] = useState([]);
  const [teams, setTeams] = useState([]);
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [todosLoading, setTodosLoading] = useState(true);
  const [year, setYear] = useState(new Date().getFullYear());

  /* ---------- to-do input ---------- */
  const [newTodo, setNewTodo] = useState("");
  const [assignees, setAssignees] = useState([]);
  const [assigneeId, setAssigneeId] = useState("");
  const [taskView, setTaskView] = useState("all");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [description, setDescription] = useState("");
  const [editingTask, setEditingTask] = useState(null);

  /* ---------- load projects & teams ---------- */
  const loadDashboard = useCallback(async () => {
    setLoading(true);
    try {
      const [pRes, tRes] = await Promise.all([
        projectsAPI.getAll(),
        teamsAPI.getAll(),
      ]);
      setProjects(Array.isArray(pRes.data) ? pRes.data : []);
      setTeams(Array.isArray(tRes.data) ? tRes.data : []);
    } catch (e) {
      toast.error(e?.response?.data?.detail || "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadDashboard(); }, [loadDashboard]);

  /* ---------- load to-dos ---------- */
  const loadTodos = useCallback(async () => {
    setTodosLoading(true);
    try {
      const res = await todosAPI.list();
      // backend: { items: [...], total, pending, done }
      setTodos(res.data.items || []);
    } catch (e) {
      toast.error(e?.response?.data?.detail || "Failed to load tasks");
    } finally {
      setTodosLoading(false);
    }
  }, []);

  useEffect(() => { loadTodos(); }, [loadTodos]);
  useEffect(() => {
    todosAPI.assignees().then((res) => setAssignees(res.data || [])).catch(() => setAssignees([]));
  }, []);

  /* ---------- to-do actions ---------- */
  const addTodo = async () => {
    const text = newTodo.trim();
    if (!text) return;
    if (editingTask) {
      try {
        const res = await todosAPI.update(editingTask, { text, description: description || null, priority, due_date: dueDate ? new Date(dueDate).toISOString() : null, ...(assigneeId ? { assignee_id: Number(assigneeId) } : {}) });
        setTodos((p) => p.map((task) => task.id === editingTask ? res.data : task));
        setEditingTask(null); setNewTodo(""); setDescription(""); setDueDate(""); setAssigneeId("");
      } catch (e) { toast.error(e?.response?.data?.detail || "Failed to update task"); }
      return;
    }
    const tempId = Date.now();
    // optimistic
    setTodos((p) => [
      ...p,
      { id: tempId, text, done: false, sort_order: p.length, created_at: new Date().toISOString() },
    ]);
    setNewTodo("");
    try {
      const res = await todosAPI.create({ text, done: false, description: description || null, priority, due_date: dueDate ? new Date(dueDate).toISOString() : null, ...(assigneeId ? { assignee_id: Number(assigneeId) } : {}) });
      setTodos((p) => p.map((t) => (t.id === tempId ? res.data : t)));
      setAssigneeId("");
      setDescription(""); setDueDate(""); setPriority("medium");
    } catch (e) {
      toast.error(e?.response?.data?.detail || "Failed to add task");
      setTodos((p) => p.filter((t) => t.id !== tempId));
    }
  };

  const toggleTodo = async (id) => {
    const prev = todos;
    setTodos((p) => p.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
    try { await todosAPI.toggle(id); }
    catch (e) {
      toast.error(e?.response?.data?.detail || "Failed to update task");
      setTodos(prev);
    }
  };

  const removeTodo = async (id) => {
    const prev = todos;
    setTodos((p) => p.filter((t) => t.id !== id));
    try { await todosAPI.remove(id); }
    catch (e) {
      toast.error(e?.response?.data?.detail || "Failed to delete task");
      setTodos(prev);
    }
  };

  const editTodo = (task) => {
    setEditingTask(task.id); setNewTodo(task.text); setDescription(task.description || "");
    setPriority(task.priority || "medium"); setAssigneeId(String(task.user_id || ""));
    setDueDate(task.due_date ? new Date(new Date(task.due_date).getTime() - new Date(task.due_date).getTimezoneOffset() * 60000).toISOString().slice(0, 16) : "");
  };

  const setTaskStatus = async (task, value) => {
    try {
      const res = await todosAPI.update(task.id, { task_status: value });
      setTodos((items) => items.map((item) => item.id === task.id ? res.data : item));
    } catch (e) { toast.error(e?.response?.data?.detail || "Failed to update status"); }
  };

  const pendingCount = useMemo(
    () => todos.filter((t) => !t.done).length,
    [todos]
  );
  const visibleTodos = todos.filter((todo) => taskView === "all" || (taskView === "assigned" ? Boolean(todo.assigned_by) : taskView === "personal" ? !todo.assigned_by : todo.task_status === taskView));

  /* ---------- derived: KPI cards ---------- */
  const kpi = useMemo(() => {
    const totalProjects = projects.length;
    const active = projects.filter(
      (p) => (p.status || "").toLowerCase() === "active"
    ).length;
    const pending = projects.filter(
      (p) => (p.status || "").toLowerCase() === "pending"
    ).length;
    const revenue = projects.reduce((sum, p) => sum + (Number(p.rate) || 0), 0);
    return { totalProjects, active, pending, revenue };
  }, [projects]);

  /* ---------- derived: line chart ---------- */
  const lineData = useMemo(() => {
    const monthCounts = Array(12).fill(0);
    const monthRevenue = Array(12).fill(0);

    projects.forEach((p) => {
      const dateStr = p.startDate || p.createdAt;
      if (!dateStr) return;
      const d = dayjs(dateStr);
      if (d.year() !== year) return;
      const m = d.month();
      monthCounts[m] += 1;
      monthRevenue[m] += Number(p.rate) || 0;
    });

    return {
      labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
      datasets: [
        {
          label: "Projects",
          data: monthCounts,
          fill: true,
          backgroundColor: `rgba(${primaryRgb}, .10)`,
          borderColor: palette.primary,
          borderWidth: 2,
          pointRadius: 4,
          pointBackgroundColor: palette.primary,
          pointBorderColor: "#fff",
          pointBorderWidth: 2,
          tension: 0.4,
          yAxisID: "y",
        },
        {
          label: "Revenue (₹)",
          data: monthRevenue,
          fill: false,
          borderColor: palette.primaryHover,
          borderWidth: 2,
          borderDash: [5, 4],
          pointRadius: 3,
          pointBackgroundColor: palette.primaryHover,
          pointBorderColor: "#fff",
          pointBorderWidth: 2,
          tension: 0.4,
          yAxisID: "y1",
        },
      ],
    };
  }, [projects, year, palette.primary, palette.primaryHover, primaryRgb]);

  const lineOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          position: "top",
          align: "end",
          labels: {
            usePointStyle: true,
            boxWidth: 8,
            font: { size: 11, weight: "600" },
            color: "#64748b",
          },
        },
        tooltip: {
          padding: 10,
          cornerRadius: 8,
          backgroundColor: "rgba(15,23,42,.92)",
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: "#94a3b8", font: { size: 11 } },
          border: { display: false },
        },
        y: {
          beginAtZero: true,
          position: "left",
          grid: { color: "rgba(148,163,184,.15)" },
          ticks: { color: "#94a3b8", font: { size: 11 }, precision: 0 },
          border: { display: false },
        },
        y1: {
          beginAtZero: true,
          position: "right",
          grid: { display: false },
          ticks: {
            color: "#94a3b8",
            font: { size: 11 },
            callback: (v) => `₹${v >= 1000 ? `${v / 1000}k` : v}`,
          },
          border: { display: false },
        },
      },
    }),
    []
  );

  /* ---------- derived: income doughnut ---------- */
  const income = useMemo(() => {
    const buckets = { High: 0, Medium: 0, Low: 0, Urgent: 0 };
    projects.forEach((p) => {
      const pr = (p.projectPriority || "Medium").toLowerCase();
      const key =
        pr === "urgent" ? "Urgent" :
        pr === "high" ? "High" :
        pr === "low" ? "Low" : "Medium";
      buckets[key] += Number(p.rate) || 0;
    });
    const total = Object.values(buckets).reduce((a, b) => a + b, 0);
    return { buckets, total };
  }, [projects]);

  const incomeData = useMemo(
    () => ({
      labels: ["High", "Medium", "Low", "Urgent"],
      datasets: [
        {
          data: [
            income.buckets.High,
            income.buckets.Medium,
            income.buckets.Low,
            income.buckets.Urgent,
          ],
          backgroundColor: [
            palette.primary,
            `rgba(${primaryRgb}, .75)`,
            `rgba(${primaryRgb}, .50)`,
            `rgba(${primaryRgb}, .25)`,
          ],
          hoverBackgroundColor: [
            palette.primary,
            `rgba(${primaryRgb}, .85)`,
            `rgba(${primaryRgb}, .65)`,
            `rgba(${primaryRgb}, .40)`,
          ],
          borderWidth: 0,
        },
      ],
    }),
    [income, palette.primary, primaryRgb]
  );

  const incomeOptions = useMemo(
    () => ({
      cutout: "75%",
      plugins: {
        tooltip: {
          enabled: true,
          padding: 8,
          cornerRadius: 6,
          callbacks: {
            label: (ctx) => ` ₹${Number(ctx.raw).toLocaleString()}`,
          },
        },
        legend: { display: false },
      },
    }),
    []
  );

  /* ---------- derived: project table ---------- */
  const tableRows = useMemo(() => {
    return [...projects]
      .sort((a, b) => (Number(b.rate) || 0) - (Number(a.rate) || 0))
      .slice(0, 6)
      .map((p) => {
        const members = Array.isArray(p.members) && p.members.length
          ? p.members
          : p.teamLead
          ? [p.teamLead]
          : [];
        return {
          id: p.id,
          name: p.projectName || p.project_name || "Untitled",
          client: p.client?.name || "—",
          progress: Number(p.progress ?? computeProgress(p.startDate, p.endDate)) || 0,
          rate: Number(p.rate) || 0,
          avatars: members.slice(0, 5).map((m) =>
            avatarFor(m.name, m.profileImage, palette.primary)
          ),
        };
      });
  }, [projects, palette.primary]);

  /* ---------- shared style ---------- */
  const glassCard = "rounded-2xl border backdrop-blur-2xl shadow-lg";
  const cardStyle = {
    background: "var(--glass-bg)",
    borderColor: "var(--glass-border)",
  };

  /* ──────────────────────────────────────────────────────────── */
  /*  render                                                     */
  /* ──────────────────────────────────────────────────────────── */

  return (
    <div className="p-4 mt-4 min-h-screen max-w-[1600px] mx-auto pb-20">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-start md:items-end gap-4 mb-6">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
            Project · Dashboard
          </p>
          <h1 className="text-2xl font-bold mt-1" style={{ color: "var(--glass-text)" }}>
            Overview
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-500">Year</span>
          <select
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className="text-sm font-bold rounded-lg px-3 py-1.5 outline-none cursor-pointer"
            style={{
              background: "var(--glass-bg)",
              border: "1px solid var(--glass-border)",
              color: "var(--glass-text)",
            }}
          >
            {[year - 2, year - 1, year, year + 1].map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Projects", value: kpi.totalProjects, trend: 12 },
          { label: "Active", value: kpi.active, trend: 8 },
          { label: "Pending", value: kpi.pending, trend: -3 },
          { label: "Revenue", value: `₹${kpi.revenue.toLocaleString()}`, trend: 22 },
        ].map((c, i) => (
          <div key={i} className={`${glassCard} p-6 relative overflow-hidden`} style={cardStyle}>
            <div
              className="absolute top-0 left-0 w-full h-1"
              style={{
                background: `linear-gradient(90deg, ${palette.primary}, ${palette.primaryHover})`,
              }}
            />
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              {c.label}
            </p>
            <div className="flex items-end gap-3 mt-2">
              <span className="text-3xl font-black" style={{ color: "var(--glass-text)" }}>
                {c.value}
              </span>
              <span
                className={`flex items-center text-xs font-bold mb-1 ${
                  c.trend >= 0 ? "text-emerald-500" : "text-rose-500"
                }`}
              >
                <AiOutlineArrowUp
                  className="mr-0.5"
                  style={{ transform: c.trend < 0 ? "rotate(180deg)" : "none" }}
                />
                {Math.abs(c.trend)}%
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Work report */}
      <div className={`${glassCard} p-6 mb-6`} style={cardStyle}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-base font-bold" style={{ color: "var(--glass-text)" }}>
            Work Report · {year}
          </h2>
          <p className="text-xs text-slate-500">
            Projects created & revenue earned per month
          </p>
        </div>
        {loading ? (
          <ChartLoader palette={palette} />
        ) : projects.length === 0 ? (
          <EmptyChart palette={palette} label="No project data for this year." />
        ) : (
          <div className="h-[360px] w-full">
            <Line data={lineData} options={lineOptions} />
          </div>
        )}
      </div>

      {/* Row: Income + To-do */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Income analysis */}
        <div
          className={`${glassCard} p-6 flex flex-col items-center justify-center relative`}
          style={cardStyle}
        >
          <h2 className="text-base font-bold mb-1" style={{ color: "var(--glass-text)" }}>
            Income Analysis
          </h2>
          <p className="text-xs text-slate-500 mb-4">Revenue split by priority</p>

          {income.total === 0 ? (
            <EmptyChart palette={palette} label="No revenue data yet." />
          ) : (
            <>
              <div className="relative w-52 h-52 flex items-center justify-center">
                <Doughnut data={incomeData} options={incomeOptions} />
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-2xl font-black" style={{ color: "var(--glass-text)" }}>
                    ₹{(income.total / 1000).toFixed(1)}k
                  </span>
                  <span className="text-[10px] font-bold text-slate-500 uppercase">
                    Total
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 w-full mt-6">
                {["High", "Medium", "Low", "Urgent"].map((k, idx) => {
                  const colors = [
                    palette.primary,
                    `rgba(${primaryRgb}, .75)`,
                    `rgba(${primaryRgb}, .50)`,
                    `rgba(${primaryRgb}, .25)`,
                  ];
                  return (
                    <div key={k} className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ background: colors[idx] }}
                      />
                      <span className="text-xs font-semibold text-slate-500">{k}</span>
                      <span
                        className="ml-auto text-xs font-bold"
                        style={{ color: "var(--glass-text)" }}
                      >
                        ₹{income.buckets[k].toLocaleString()}
                      </span>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* To-do list */}
        <div className={`${glassCard} p-6 flex flex-col`} style={cardStyle}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-base font-bold" style={{ color: "var(--glass-text)" }}>
              To-Do List
            </h2>
            <span
              className="text-xs font-bold px-2 py-1 rounded-md"
              style={{ background: palette.primarySoft, color: palette.primary }}
            >
              {pendingCount} pending
            </span>
          </div>

          {/* Add */}
          <div className="mb-3 flex flex-wrap gap-2">
            <select aria-label="Task assignee" className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs" value={assigneeId} onChange={(e) => setAssigneeId(e.target.value)}>
              <option value="">Myself</option>
              {assignees.map((person) => <option key={person.id} value={person.id}>{person.name}</option>)}
            </select>
            <select aria-label="Task view" className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs" value={taskView} onChange={(e) => setTaskView(e.target.value)}>
              <option value="all">All tasks</option><option value="assigned">Assigned tasks</option><option value="personal">Personal tasks</option><option value="in_progress">In progress</option><option value="done">Completed</option>
            </select>
            <select aria-label="Task priority" className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs" value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="low">Low priority</option><option value="medium">Medium priority</option><option value="high">High priority</option><option value="urgent">Urgent</option>
            </select>
            <input aria-label="Task due date" type="datetime-local" className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          </div>
          <textarea aria-label="Task description" placeholder="Task details (optional)" className="mb-3 w-full rounded-lg border border-slate-200 p-2 text-sm" value={description} onChange={(e) => setDescription(e.target.value)} />
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTodo()}
              placeholder="Add a new task..."
              className="flex-1 h-10 px-3 rounded-lg text-sm outline-none"
              style={{
                background: "var(--glass-hover)",
                border: "1px solid var(--glass-border)",
                color: "var(--glass-text)",
              }}
            />
            <button
              onClick={addTodo}
              disabled={!newTodo.trim()}
              className="px-4 h-10 rounded-lg text-sm font-bold inline-flex items-center gap-1 disabled:opacity-50 transition-all"
              style={{
                background: `linear-gradient(135deg, ${palette.primary}, ${palette.primaryHover})`,
                color: "#fff",
              }}
            >
              <FiPlus size={14} /> {editingTask ? "Save" : "Add"}
            </button>
          </div>

          {/* Items */}
          {todosLoading ? (
            <TableLoader palette={palette} />
          ) : visibleTodos.length === 0 ? (
            <div
              className="flex-1 flex flex-col items-center justify-center text-center py-10 rounded-xl border border-dashed"
              style={{ borderColor: "var(--glass-border)" }}
            >
              <FiActivity size={28} className="text-slate-400 mb-2" />
              <p className="text-sm text-slate-500">No tasks yet. Add your first one above.</p>
            </div>
          ) : (
            <ul className="space-y-1.5 max-h-[340px] overflow-y-auto pr-1">
              {visibleTodos.map((t) => (
                <li
                  key={t.id}
                  className="group flex items-start gap-3 p-2.5 rounded-lg transition-colors hover:bg-white/5"
                >
                  <button
                    onClick={() => toggleTodo(t.id)}
                    className="mt-0.5 w-5 h-5 rounded flex items-center justify-center border transition-colors shrink-0"
                    style={{
                      background: t.done ? palette.primary : "transparent",
                      borderColor: t.done ? palette.primary : "var(--glass-border)",
                    }}
                  >
                    {t.done && <FiCheck size={12} className="text-white" />}
                  </button>
                  <span
                    className="flex-1 text-sm break-words"
                    style={{
                      color: t.done ? "var(--glass-text-muted)" : "var(--glass-text)",
                      textDecoration: t.done ? "line-through" : "none",
                      fontWeight: t.done ? 400 : 500,
                    }}
                  >
                    {t.text}
                    {t.assignee_name && <span className="mt-1 block text-xs font-normal text-slate-500">{t.assigned_by ? `Assigned to ${t.assignee_name}` : "Personal task"}</span>}
                    {t.assigner_name && <span className="block text-xs text-slate-500">Assigned by {t.assigner_name}</span>}
                    {t.description && <span className="block text-xs text-slate-500">{t.description}</span>}
                    {t.due_date && <span className="block text-xs text-slate-500">Due {new Date(t.due_date).toLocaleString()}</span>}
                  </span>
                  <div className="flex shrink-0 flex-col gap-1 text-xs">
                    <span className={t.priority === "urgent" ? "font-semibold text-rose-600" : "text-slate-500"}>{t.priority || "medium"}</span>
                    <select aria-label={`Status for ${t.text}`} value={t.task_status || (t.done ? "done" : "todo")} onChange={(e) => setTaskStatus(t, e.target.value)} className="rounded border border-slate-200 bg-white px-1 py-0.5">
                      <option value="todo">To do</option><option value="in_progress">In progress</option><option value="done">Done</option>
                    </select>
                    <button type="button" onClick={() => editTodo(t)} className="text-blue-600">Edit</button>
                  </div>
                  <button
                    onClick={() => removeTodo(t.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-rose-500/10"
                    title="Delete"
                  >
                    <FiTrash2 size={14} className="text-rose-500" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Project list table */}
      <div className={`${glassCard} overflow-hidden flex flex-col mb-6`} style={cardStyle}>
        <div
          className="p-5 border-b flex justify-between items-center"
          style={{ borderColor: "var(--glass-border)" }}
        >
          <h2 className="text-base font-bold" style={{ color: "var(--glass-text)" }}>
            Project List
          </h2>
          <span className="text-xs text-slate-500">
            Top {Math.min(6, projects.length)} by rate
          </span>
        </div>

        {loading ? (
          <TableLoader palette={palette} />
        ) : tableRows.length === 0 ? (
          <div className="py-12 text-center text-slate-500 text-sm">No projects yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead
                style={{
                  background: "var(--glass-hover)",
                  borderBottom: "1px solid var(--glass-border)",
                }}
              >
                <tr>
                  {["Project", "Client", "Team", "Progress", "Rate"].map((h) => (
                    <th
                      key={h}
                      className="py-3 px-5 text-[11px] font-bold text-slate-500 uppercase tracking-wider"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tableRows.map((r) => (
                  <tr key={r.id} style={{ borderTop: "1px solid var(--glass-border)" }}>
                    <td className="py-3 px-5 font-bold" style={{ color: "var(--glass-text)" }}>
                      {r.name}
                    </td>
                    <td className="py-3 px-5" style={{ color: "var(--glass-text-muted)" }}>
                      {r.client}
                    </td>
                    <td className="py-3 px-5">
                      <div className="flex -space-x-2">
                        {r.avatars.length === 0 ? (
                          <span className="text-xs text-slate-500">—</span>
                        ) : (
                          r.avatars.map((src, i) => (
                            <img
                              key={i}
                              src={src}
                              alt="Member"
                              className="w-7 h-7 rounded-full border-2 border-white/70 shadow-sm object-cover"
                              style={{ zIndex: 10 - i }}
                            />
                          ))
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-5 w-48">
                      <div className="flex items-center gap-2">
                        <div
                          className="h-2 flex-1 rounded-full overflow-hidden"
                          style={{ background: palette.primarySoft }}
                        >
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${r.progress}%`,
                              background: `linear-gradient(90deg, ${palette.primary}, ${palette.primaryHover})`,
                            }}
                          />
                        </div>
                        <span className="text-[11px] font-bold w-8" style={{ color: "var(--glass-text)" }}>
                          {r.progress}%
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-5 font-bold" style={{ color: palette.primary }}>
                      {r.rate ? `₹${r.rate.toLocaleString()}` : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Project teams */}
      <div className={`${glassCard} p-6`} style={cardStyle}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-base font-bold" style={{ color: "var(--glass-text)" }}>
            Project Teams
          </h2>
          <span className="text-xs text-slate-500">{teams.length} teams</span>
        </div>

        {loading ? (
          <TableLoader palette={palette} />
        ) : teams.length === 0 ? (
          <div className="py-12 text-center text-slate-500 text-sm">No teams yet.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {teams.map((t) => (
              <TeamCard key={t.id} team={t} palette={palette} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/* ──────────────────────────────────────────────────────────── */
/*  sub-components                                             */
/* ──────────────────────────────────────────────────────────── */

const ChartLoader = ({ palette }) => (
  <div className="h-[360px] flex flex-col items-center justify-center">
    <div
      className="w-9 h-9 border-4 border-t-transparent rounded-full animate-spin mb-3"
      style={{ borderColor: palette.primarySoft, borderTopColor: palette.primary }}
    />
    <p className="text-sm text-slate-500">Loading chart...</p>
  </div>
);

const EmptyChart = ({ palette, label }) => (
  <div className="h-[220px] flex flex-col items-center justify-center text-center">
    <div
      className="w-14 h-14 rounded-full flex items-center justify-center mb-3"
      style={{ background: palette.primarySoft }}
    >
      <FiActivity size={22} style={{ color: palette.primary }} />
    </div>
    <p className="text-sm text-slate-500">{label}</p>
  </div>
);

const TableLoader = ({ palette }) => (
  <div className="py-10 flex flex-col items-center justify-center">
    <div
      className="w-8 h-8 border-4 border-t-transparent rounded-full animate-spin mb-3"
      style={{ borderColor: palette.primarySoft, borderTopColor: palette.primary }}
    />
    <p className="text-sm text-slate-500">Loading...</p>
  </div>
);

const TeamCard = ({ team, palette }) => {
  const lead = team.teamLead || team.lead || null;
  const members = Array.isArray(team.members) ? team.members : [];
  const leadName = lead?.name || "Unassigned";
  const leadImg = avatarFor(leadName, lead?.profileImage, palette.primary);

  const tags = [];
  if (team.department?.name) tags.push({ label: team.department.name });
  if (team.teamType) tags.push({ label: team.teamType });
  if (Array.isArray(team.skills)) {
    team.skills
      .slice(0, 3)
      .forEach((s) => tags.push({ label: typeof s === "string" ? s : s.name }));
  }

  return (
    <div
      className="rounded-2xl border backdrop-blur-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden group"
      style={{ background: "var(--glass-bg)", borderColor: "var(--glass-border)" }}
    >
      <div
        className="h-16 relative"
        style={{ background: `linear-gradient(90deg, ${palette.primarySoft}, transparent)` }}
      >
        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      <div className="px-5 flex flex-col items-center -mt-8 relative z-10">
        <img
          src={leadImg}
          alt={leadName}
          className="w-16 h-16 rounded-full ring-4 ring-white/70 shadow-sm object-cover bg-white mb-2"
        />
        <h3
          className="text-sm font-bold leading-tight text-center"
          style={{ color: "var(--glass-text)" }}
        >
          {team.teamName || team.team_name || "Team"}
        </h3>
        <p className="text-xs font-semibold mt-0.5" style={{ color: "var(--glass-text-muted)" }}>
          {leadName}
        </p>
        <span
          className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mt-1.5 border"
          style={{
            color: palette.primary,
            background: palette.primarySoft,
            borderColor: palette.primaryBorder,
          }}
        >
          Team Lead
        </span>
      </div>

      {tags.length > 0 && (
        <div className="px-4 py-3 flex flex-wrap justify-center gap-1.5">
          {tags.map((tag, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 text-[10px] font-semibold rounded-md border"
              style={{
                background: "var(--glass-hover)",
                borderColor: "var(--glass-border)",
                color: "var(--glass-text)",
              }}
            >
              {tag.label}
            </span>
          ))}
        </div>
      )}

      <div
        className="mt-auto px-4 py-3 border-t flex items-center justify-between"
        style={{ background: "var(--glass-hover)", borderColor: "var(--glass-border)" }}
      >
        <div className="flex flex-col">
          <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
            <FiUsers size={9} /> Members
          </span>
          <span className="text-xs font-bold mt-0.5" style={{ color: "var(--glass-text)" }}>
            {members.length || team.employeeCount || 0}
          </span>
        </div>

        <div className="flex -space-x-2">
          {members.slice(0, 4).map((m, idx) => (
            <img
              key={m.id ?? idx}
              src={avatarFor(m.name, m.profileImage, palette.primary)}
              alt={m.name}
              className="w-7 h-7 rounded-full border-2 border-white/70 shadow-sm object-cover"
              style={{ zIndex: 10 - idx }}
            />
          ))}
          {members.length > 4 && (
            <div
              className="w-7 h-7 rounded-full border-2 border-white/70 flex items-center justify-center text-[9px] font-bold shadow-sm z-0"
              style={{ background: palette.primarySoft, color: palette.primary }}
            >
              +{members.length - 4}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const paletteShape = PropTypes.shape({ primary: PropTypes.string, primarySoft: PropTypes.string, primaryBorder: PropTypes.string });
ChartLoader.propTypes = { palette: paletteShape.isRequired };
EmptyChart.propTypes = { palette: paletteShape.isRequired, label: PropTypes.string };
TableLoader.propTypes = { palette: paletteShape.isRequired };
TeamCard.propTypes = { palette: paletteShape.isRequired, team: PropTypes.shape({
  teamLead: PropTypes.object, lead: PropTypes.object, members: PropTypes.array, department: PropTypes.object,
  teamType: PropTypes.string, skills: PropTypes.array, teamName: PropTypes.string, team_name: PropTypes.string,
  employeeCount: PropTypes.number,
}).isRequired };

export default Dashboard;