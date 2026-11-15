/* eslint-disable no-unused-vars */
import { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  FiPlus, FiTrash2, FiUserPlus, FiSearch, FiX,
  FiUsers,
} from "react-icons/fi";
import {
  fetchTeams,
  createTeam,
  deleteTeam,
  selectTeams,
  selectTeamsLoading,
  selectTeamsSaving,
  clearTeamError,
} from "../../../store/slices/teamSlice";
import {
  fetchEmployees,
  selectEmployees,
} from "../../../store/slices/employeeSlice";
import { useTheme } from "../../../context/ThemeContext";

const EMPTY_FORM = {
  teamName: "",
  description: "",
  leadId: "",
  memberIds: [],
};

const empKey = (e) => e.id ?? e.ID ?? e.employeeId;

const Teams = () => {
  const { themes, theme } = useTheme();
  const primaryHex = themes[theme]?.primary || "#0098F1";

  const avatarUrl = (name) => {
    const hex = (primaryHex || "#0098F1").replace("#", "");
    return `https://ui-avatars.com/api/?background=f1f5f9&color=${hex}&name=${encodeURIComponent(name || "?")}`;
  };

  const dispatch = useDispatch();
  const teams = useSelector(selectTeams) || [];
  const employees = useSelector(selectEmployees) || [];
  const loading = useSelector(selectTeamsLoading);
  const saving = useSelector(selectTeamsSaving);

  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    dispatch(fetchTeams());
    dispatch(fetchEmployees());
  }, [dispatch]);

  const teamsToDisplay = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return teams;
    return teams.filter(
      (t) =>
        t.teamName.toLowerCase().includes(q) ||
        (t.description || "").toLowerCase().includes(q)
    );
  }, [teams, searchQuery]);

  const takenByTeamId = useMemo(() => {
    const map = {};
    teams.forEach((t) => {
      (t.members || []).forEach((m) => {
        const k = m.id ?? m.ID ?? m.employeeId;
        if (k != null) map[k] = t.teamName;
      });
    });
    return map;
  }, [teams]);

  const toggleMember = (empId) => {
    if (empId == null) return toast.error("Missing employee ID");
    setForm((prev) => {
      const has = prev.memberIds.includes(empId);
      return {
        ...prev,
        memberIds: has
          ? prev.memberIds.filter((id) => id !== empId)
          : [...prev.memberIds, empId],
      };
    });
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setForm(EMPTY_FORM);
  };

  const handleCreate = async () => {
    if (!form.teamName.trim()) return toast.error("Team name is required");

    const payload = {
      teamName: form.teamName.trim(),
      description: form.description.trim() || undefined,
      leadId: form.leadId ? parseInt(form.leadId, 10) : undefined,
      memberIds: form.memberIds,
    };

    const result = await dispatch(createTeam(payload));
    if (createTeam.fulfilled.match(result)) {
      toast.success("Team created successfully!");
      closeModal();
    } else {
      toast.error(result.payload || "Failed to create team");
      dispatch(clearTeamError());
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this team?")) return;
    const result = await dispatch(deleteTeam(id));
    if (deleteTeam.fulfilled.match(result)) {
      toast.success("Team deleted");
    } else {
      toast.error(result.payload || "Failed to delete team");
    }
  };

  return (
    <div className="p-4 mt-4 min-h-screen max-w-[1600px] mx-auto pb-20">

      {/* ─── Page Header ─── */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
            HR · Management
          </p>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">Teams</h1>
          <p className="text-sm text-slate-500 mt-0.5">Manage departments and team leads.</p>
        </div>
        <div className="flex flex-col sm:flex-row w-full md:w-auto gap-3">
          <div className="relative w-full sm:w-64">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="search"
              placeholder="Search teams..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none shadow-sm transition-all"
            />
          </div>
          <button
            onClick={() => { setForm(EMPTY_FORM); setIsModalOpen(true); }}
            className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-primary-foreground px-4 py-2.5 rounded-lg text-sm font-bold shadow-sm shadow-primary-sm transition-colors whitespace-nowrap"
          >
            <FiPlus size={16} /> Add Team
          </button>
        </div>
      </div>

      {/* ─── Teams Grid ─── */}
      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center text-slate-400 bg-white rounded-2xl border border-slate-200 shadow-sm">
          <div className="w-8 h-8 border-4 border-slate-200 border-t-primary rounded-full animate-spin mb-4"></div>
          <p className="text-sm font-medium text-slate-600">Loading teams...</p>
        </div>
      ) : teamsToDisplay.length === 0 ? (
        <div className="py-20 flex flex-col items-center justify-center text-slate-400 bg-white rounded-2xl border border-slate-200 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-4">
            <FiUsers size={28} className="text-slate-300" />
          </div>
          <h3 className="text-base font-semibold text-slate-800 mb-1">No teams found</h3>
          <p className="text-sm text-slate-500">Create your first team to get started.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {teamsToDisplay.map((team) => {
            const members = team.members || [];
            const leadName = team.lead?.name || team.leadName || "Unassigned";

            return (
              <div
                key={team.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden group relative"
              >
                {/* Decorative Header — theme tint */}
                <div className="h-20 bg-gradient-to-r from-primary-soft via-primary-soft/50 to-transparent relative">
                  <button
                    onClick={() => handleDelete(team.id)}
                    className="absolute top-3 right-3 p-1.5 bg-white/80 backdrop-blur-sm text-rose-500 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:bg-rose-50"
                    title="Delete Team"
                  >
                    <FiTrash2 size={14} />
                  </button>
                </div>

                {/* Avatar & Title */}
                <div className="px-5 flex flex-col items-center -mt-10 relative z-10">
                  <img
                    src={team.image || avatarUrl(team.teamName)}
                    className="w-20 h-20 rounded-full ring-4 ring-white shadow-sm object-cover bg-white mb-3"
                    alt={team.teamName}
                  />
                  <h2 className="text-lg font-bold text-slate-800 leading-tight text-center truncate w-full">
                    {team.teamName}
                  </h2>

                  {team.description ? (
                    <p className="text-xs text-slate-500 text-center line-clamp-2 mt-1 px-2">
                      {team.description}
                    </p>
                  ) : (
                    <p className="text-xs text-slate-400 italic text-center mt-1">No description</p>
                  )}
                </div>

                {/* Team Lead Info */}
                <div className="px-5 py-4 flex-1">
                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Team Lead</p>
                    <p className="text-sm font-semibold text-primary">{leadName}</p>
                  </div>
                </div>

                {/* Footer: Members */}
                <div className="px-5 py-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <span className="text-[11px] font-bold text-slate-500">{members.length} Members</span>
                  </div>

                  {/* Overlapping Avatars */}
                  <div className="flex -space-x-2">
                    {members.slice(0, 4).map((m, idx) => (
                      <img
                        key={m.id ?? m.ID ?? m.employeeId ?? idx}
                        src={m.profileImage || avatarUrl(m.name)}
                        alt={m.name}
                        title={m.name}
                        className="w-7 h-7 rounded-full border-2 border-white shadow-sm object-cover"
                        style={{ zIndex: 10 - idx }}
                      />
                    ))}
                    {members.length > 4 && (
                      <div className="w-7 h-7 rounded-full border-2 border-white bg-primary-soft text-primary flex items-center justify-center text-[10px] font-bold shadow-sm z-0">
                        +{members.length - 4}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ─── Create Team Modal ─── */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm transition-opacity">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">

            <div className="flex justify-between items-center p-5 border-b border-slate-100 bg-slate-50/50 flex-shrink-0">
              <h2 className="text-lg font-bold text-slate-800">Create New Team</h2>
              <button onClick={closeModal} className="p-1.5 text-slate-400 hover:bg-slate-200 rounded-lg transition-colors">
                <FiX size={18} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Team Name <span className="text-rose-500">*</span></label>
                <input
                  type="text"
                  value={form.teamName}
                  onChange={(e) => setForm((p) => ({ ...p, teamName: e.target.value }))}
                  className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none text-sm transition-all"
                  placeholder="e.g. Web Development Team"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none text-sm transition-all resize-none"
                  placeholder="Short description (optional)"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Team Lead</label>
                <select
                  value={form.leadId}
                  onChange={(e) => setForm((p) => ({ ...p, leadId: e.target.value }))}
                  className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary-ring outline-none text-sm transition-all cursor-pointer"
                >
                  <option value="">— Select a Team Lead —</option>
                  {employees.map((e) => {
                    const k = empKey(e);
                    return <option key={k} value={k}>{e.name} ({e.email})</option>;
                  })}
                </select>
              </div>

              <div>
                <label className="flex items-center justify-between text-xs font-bold text-slate-700 mb-2">
                  <span className="flex items-center gap-1"><FiUserPlus /> Select Members</span>
                  <span className="text-primary bg-primary-soft px-2 py-0.5 rounded-full">{form.memberIds.length} selected</span>
                </label>

                <div className="border border-slate-200 rounded-xl max-h-60 overflow-y-auto divide-y divide-slate-100">
                  {employees.length === 0 && <div className="p-4 text-center text-sm text-slate-500">No employees found</div>}
                  {employees.map((e) => {
                    const k = empKey(e);
                    const inTeam = takenByTeamId[k];
                    const checked = form.memberIds.includes(k);

                    return (
                      <label
                        key={k}
                        className={`flex items-center gap-3 p-3 cursor-pointer transition-colors ${
                          checked ? "bg-primary-soft/40" : "hover:bg-slate-50"
                        } ${inTeam && !checked ? "opacity-60" : ""}`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleMember(k)}
                          className="w-4 h-4 accent-[var(--primary)] rounded border-slate-300 cursor-pointer"
                        />
                        <img
                          src={e.profileImage || avatarUrl(e.name)}
                          className="w-8 h-8 rounded-full border border-slate-200"
                          alt=""
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-slate-800 truncate">{e.name}</p>
                          <p className="text-[11px] text-slate-500 truncate">{e.email} · {e.role}</p>
                        </div>
                        {inTeam && !checked && (
                          <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded">In "{inTeam}"</span>
                        )}
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-3 flex-shrink-0">
              <button onClick={closeModal} className="px-5 py-2.5 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-200 transition-colors">
                Cancel
              </button>
              <button
                onClick={handleCreate}
                disabled={saving}
                className="px-6 py-2.5 rounded-lg bg-primary hover:bg-primary-hover text-primary-foreground text-sm font-bold shadow-sm shadow-primary-sm transition-all disabled:opacity-50"
              >
                {saving ? "Creating..." : "Create Team"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Teams;