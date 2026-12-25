import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { todosAPI } from "../../services/api";
import { canDeleteTask, canEditTask, filterTasks, taskMetrics, taskStatus } from "./taskUi.mjs";
import { CalendarDays, CheckCircle2, Clock3, ListTodo, Plus, Search, UserRound } from "lucide-react";

const blank = { text: "", description: "", assignee_id: "", priority: "medium", due_date: "", project_id: "" };
const dateInput = (value) => value ? new Date(new Date(value).getTime() - new Date(value).getTimezoneOffset() * 60000).toISOString().slice(0, 16) : "";

export default function TaskManagement() {
  const user = useSelector((state) => state.auth.user);
  const [items, setItems] = useState([]);
  const [people, setPeople] = useState([]);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [editorOpen, setEditorOpen] = useState(false);
  const [view, setView] = useState("list");
  const [editingTask, setEditingTask] = useState(null);
  const canDelete = (task) => canDeleteTask(task, user?.id);
  const canEdit = (task) => canEditTask(task, user?.id, user?.role?.toLowerCase());
  const load = async () => {
    setLoading(true);
    try { const res = await todosAPI.list(); setItems(res.data.items || []); }
    catch (e) { setError(e.response?.data?.detail || "Could not load tasks"); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); todosAPI.assignees().then((res) => setPeople(res.data || [])).catch(() => {}); }, []);
  const save = async (e) => {
    e.preventDefault(); setBusy(true); setError("");
    const payload = { ...form, text: form.text.trim(), assignee_id: form.assignee_id ? Number(form.assignee_id) : null,
      project_id: form.project_id ? Number(form.project_id) : null, due_date: form.due_date ? new Date(form.due_date).toISOString() : null };
    if (editingTask && payload.assignee_id === editingTask.user_id) delete payload.assignee_id;
    if (editingTask && payload.project_id === (editingTask.project_id || null)) delete payload.project_id;
    if (!payload.text) { setError("Enter a task title"); setBusy(false); return; }
    try {
      if (editing) await todosAPI.update(editing, payload); else await todosAPI.create(payload);
      setForm(blank); setEditing(null); setEditingTask(null); setEditorOpen(false); await load();
    } catch (err) { setError(err.response?.data?.detail || "Could not save task"); }
    finally { setBusy(false); }
  };
  const edit = (task) => {
    setEditing(task.id); setEditingTask(task); setEditorOpen(true); setForm({ text: task.text, description: task.description || "", assignee_id: task.user_id || "", priority: task.priority || "medium", due_date: dateInput(task.due_date), project_id: task.project_id || "" });
  };
  const changeStatus = async (task, value) => {
    try { await todosAPI.update(task.id, { task_status: value }); await load(); }
    catch (e) { setError(e.response?.data?.detail || "Could not update task"); }
  };
  const remove = async (task) => {
    if (!window.confirm("Delete this task?")) return;
    try { await todosAPI.remove(task.id); await load(); }
    catch (e) { setError(e.response?.data?.detail || "Could not delete task"); }
  };
  const visible = filterTasks(items, { filter, search, userId: user?.id });
  const metrics = taskMetrics(items, user?.id);
  const statuses = [["todo", "To do"], ["in_progress", "In progress"], ["done", "Done"]];
  const priorityTone = { urgent: "bg-rose-50 text-rose-700", high: "bg-amber-50 text-amber-700", medium: "bg-sky-50 text-sky-700", low: "bg-slate-100 text-slate-600" };
  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Work management</p><h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Task Management</h1><p className="mt-1 text-sm text-slate-500">Assign, track and complete individual tasks with or without a project.</p></div><button onClick={() => { setEditing(null); setEditingTask(null); setForm(blank); setEditorOpen(true); }} className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"><Plus size={16} /> New task</button></header>
      <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">{[[ListTodo, "Total tasks", metrics.total], [UserRound, "Assigned to me", metrics.mine], [Clock3, "In progress", metrics.inProgress], [CheckCircle2, "Completed", metrics.completed]].map(([Icon, label, value]) => <div key={label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"><Icon size={18} className="text-blue-600" /><p className="mt-3 text-2xl font-bold text-slate-900">{value}</p><p className="text-xs text-slate-500">{label}</p></div>)}</section>
      {error && <p role="alert" className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
      {editorOpen && <form onSubmit={save} className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-2">
        <h2 className="text-lg font-semibold sm:col-span-2">{editing ? "Edit task" : "Create a task"}</h2>
        <label className="text-sm">Task title<input className="mt-1 w-full rounded border p-2" value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} required /></label>
        <label className="text-sm">Assign to<select className="mt-1 w-full rounded border p-2" value={form.assignee_id} onChange={(e) => setForm({ ...form, assignee_id: e.target.value })}><option value="">Myself</option>{editingTask?.assignee_name && <option value={editingTask.user_id}>{editingTask.assignee_name}</option>}{people.filter((person) => person.id !== editingTask?.user_id).map((person) => <option key={person.id} value={person.id}>{person.name}</option>)}</select></label>
        <label className="text-sm">Priority<select className="mt-1 w-full rounded border p-2" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option><option value="urgent">Urgent</option></select></label>
        <label className="text-sm">Due date<input type="datetime-local" className="mt-1 w-full rounded border p-2" value={form.due_date} onChange={(e) => setForm({ ...form, due_date: e.target.value })} /></label>
        <label className="text-sm sm:col-span-2">Description<textarea className="mt-1 w-full rounded border p-2" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
        <p className="text-xs text-slate-500 sm:col-span-2">No project is required. Leave the task standalone, or retain its project when editing an existing project task.</p>
        <div className="flex gap-2"><button disabled={busy} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white" type="submit">{busy ? "Saving…" : editing ? "Save changes" : "Create task"}</button><button type="button" onClick={() => { setEditing(null); setEditingTask(null); setForm(blank); setEditorOpen(false); }} className="rounded-lg border px-4 py-2 text-sm">Cancel</button></div>
      </form>}
      <div className="flex flex-wrap items-center justify-between gap-3"><div className="flex flex-wrap gap-2"><label className="flex items-center gap-2 rounded-lg border bg-white px-3 py-2"><Search size={15} className="text-slate-400" /><input aria-label="Search tasks" className="w-40 text-sm outline-none" placeholder="Search tasks" value={search} onChange={(e) => setSearch(e.target.value)} /></label><select aria-label="Filter tasks" className="rounded-lg border bg-white p-2 text-sm" value={filter} onChange={(e) => setFilter(e.target.value)}><option value="all">All tasks</option><option value="mine">Assigned to me</option><option value="assigned">Assigned tasks</option><option value="standalone">Without project</option><option value="overdue">Overdue</option><option value="in_progress">In progress</option><option value="done">Done</option></select></div><div className="flex rounded-lg border bg-white p-1">{["list", "board"].map((mode) => <button key={mode} onClick={() => setView(mode)} aria-pressed={view === mode} className={`rounded px-3 py-1 text-sm capitalize ${view === mode ? "bg-blue-50 font-semibold text-blue-700" : "text-slate-500"}`}>{mode}</button>)}</div></div>
      {loading ? <p className="py-10 text-center text-sm text-slate-500">Loading tasks…</p> : visible.length === 0 ? <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center"><ListTodo className="mx-auto text-slate-400" /><p className="mt-2 text-sm text-slate-500">No tasks found. Create a task or change your filters.</p></div> : view === "list" ? <ul className="space-y-2">{visible.map((task) => <li key={task.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"><div><p className="font-semibold text-slate-900">{task.text}</p><p className="mt-1 text-xs text-slate-500">{task.assignee_name || "Me"}{task.due_date ? ` · Due ${new Date(task.due_date).toLocaleString()}` : ""}{!task.project_id ? " · Standalone" : ""}</p>{task.description && <p className="mt-2 text-sm text-slate-600">{task.description}</p>}</div><div className="flex flex-wrap items-center gap-2"><span className={`rounded-full px-2 py-1 text-xs font-medium capitalize ${priorityTone[task.priority] || priorityTone.medium}`}>{task.priority || "medium"}</span><select aria-label={`Status for ${task.text}`} className="rounded border p-1 text-sm" value={taskStatus(task)} onChange={(e) => changeStatus(task, e.target.value)}>{statuses.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>{canEdit(task) && <button className="text-sm text-blue-600" onClick={() => edit(task)}>Edit</button>}{canDelete(task) && <button className="text-sm text-rose-600" onClick={() => remove(task)}>Delete</button>}</div></li>)}</ul> : <div className="grid gap-3 lg:grid-cols-3">{statuses.map(([status, label]) => <section key={status} className="rounded-2xl border border-slate-200 bg-slate-50 p-3"><h2 className="mb-3 text-sm font-semibold">{label} <span className="text-slate-400">({visible.filter((task) => taskStatus(task) === status).length})</span></h2><div className="space-y-2">{visible.filter((task) => taskStatus(task) === status).map((task) => <article key={task.id} className="rounded-xl border border-slate-200 bg-white p-3"><p className="font-medium">{task.text}</p><p className="mt-1 text-xs text-slate-500">{task.assignee_name || "Me"}</p>{task.due_date && <p className="mt-1 flex items-center gap-1 text-xs text-slate-500"><CalendarDays size={12} />{new Date(task.due_date).toLocaleDateString()}</p>}<div className="mt-3 flex gap-2">{canEdit(task) && <button className="text-xs text-blue-600" onClick={() => edit(task)}>Edit</button>}<select aria-label={`Status for ${task.text}`} className="rounded border text-xs" value={status} onChange={(e) => changeStatus(task, e.target.value)}>{statuses.map(([value, title]) => <option key={value} value={value}>{title}</option>)}</select></div></article>)}</div></section>)}</div>}
    </div>
  );
}
