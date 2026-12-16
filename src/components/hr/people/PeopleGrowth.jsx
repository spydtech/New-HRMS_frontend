import { useCallback, useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { useSelector } from "react-redux";
import { BookOpen, BriefcaseBusiness, Check, ChevronRight, MessageSquareText, Plus, Sparkles, Trash2, Users } from "lucide-react";
import { peopleGrowthAPI } from "../../../services/api";

const HR_ROLES = new Set(["super_admin", "company_admin", "hr", "hr_admin", "admin"]);
const inputClass = "w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100";
const panels = ["Skills & matches", "Objectives & key results", "Feedback"];

const getRows = (response) => (Array.isArray(response?.data) ? response.data : []);
const getError = (error) => error?.response?.data?.detail || error?.message || "Could not load this section.";
const dateValue = (days = 0) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
};

function SectionTitle({ icon: Icon, title, detail }) {
  return (
    <div className="mb-4 flex items-start gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
        <Icon size={19} aria-hidden="true" />
      </span>
      <div>
        <h2 className="font-semibold text-slate-900">{title}</h2>
        <p className="text-sm text-slate-500">{detail}</p>
      </div>
    </div>
  );
}

SectionTitle.propTypes = {
  icon: PropTypes.elementType.isRequired,
  title: PropTypes.string.isRequired,
  detail: PropTypes.string.isRequired,
};

function PeopleGrowth({ initialPanel = panels[0] }) {
  const user = useSelector((state) => state.auth?.user || {});
  const role = String(user.role || "").toLowerCase().replace(/\s+/g, "_");
  const canManage = HR_ROLES.has(role);
  const [activePanel, setActivePanel] = useState(initialPanel);
  const [skills, setSkills] = useState([]);
  const [matches, setMatches] = useState([]);
  const [objectives, setObjectives] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [colleagues, setColleagues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);
  const [roleSaving, setRoleSaving] = useState(false);
  const [showRoleForm, setShowRoleForm] = useState(false);
  const [roleForm, setRoleForm] = useState({ title: "", department: "", location: "", description: "", required_skills: "" });
  const [skillForm, setSkillForm] = useState({ name: "", proficiency: "3", interested_in_learning: false, user_id: "" });
  const [objectiveForm, setObjectiveForm] = useState({
    title: "",
    description: "",
    owner_user_id: "",
    period_start: dateValue(),
    period_end: dateValue(90),
    key_results: "",
  });
  const [feedbackForm, setFeedbackForm] = useState({
    subject_user_id: "",
    feedback_type: "continuous",
    message: "",
  });
  const [progressDrafts, setProgressDrafts] = useState({});

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    const requests = [
      peopleGrowthAPI.skills(),
      peopleGrowthAPI.matches(),
      peopleGrowthAPI.objectives(),
      peopleGrowthAPI.feedback(),
      peopleGrowthAPI.colleagues(),
    ];
    if (canManage) requests.push(peopleGrowthAPI.skillsDirectory());
    const results = await Promise.allSettled(requests);
    const failed = [];
    const assign = (index, setter, label) => {
      if (results[index].status === "fulfilled") setter(getRows(results[index].value));
      else failed.push(`${label}: ${getError(results[index].reason)}`);
    };
    assign(0, setSkills, "Skills");
    if (results[1].status === "fulfilled") setMatches(getRows(results[1].value));
    else failed.push(`Role matches: ${getError(results[1].reason)}`);
    assign(2, setObjectives, "Objectives");
    assign(3, setFeedback, "Feedback");
    assign(4, setColleagues, "Colleagues");
    if (canManage && results[5].status === "fulfilled") setSkills(getRows(results[5].value));
    else if (canManage) failed.push(`Skills directory: ${getError(results[5].reason)}`);
    if (failed.length) setError(failed.join(" · "));
    setLoading(false);
  }, [canManage]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const skillCount = skills.length;
  const objectivesInProgress = useMemo(
    () => objectives.filter((objective) => objective.status === "active").length,
    [objectives]
  );

  const addSkill = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      await peopleGrowthAPI.addSkill({
        ...skillForm,
        proficiency: Number(skillForm.proficiency),
        user_id: Number(skillForm.user_id) || undefined,
      });
      setSkillForm({ name: "", proficiency: "3", interested_in_learning: false, user_id: "" });
      setNotice("Skill added to your profile.");
      await loadData();
    } catch (requestError) {
      setError(getError(requestError));
    } finally {
      setSaving(false);
    }
  };

  const deleteSkill = async (skill) => {
    setError("");
    setNotice("");
    try {
      await peopleGrowthAPI.deleteSkill(skill.id);
      setNotice("Skill removed.");
      await loadData();
    } catch (requestError) {
      setError(getError(requestError));
    }
  };

  const addLearningInterest = async (name) => {
    setError("");
    setNotice("");
    try {
      await peopleGrowthAPI.addSkill({
        name,
        proficiency: 1,
        interested_in_learning: true,
      });
      setNotice(`Learning interest added: ${name}.`);
      await loadData();
    } catch (requestError) {
      setError(getError(requestError));
    }
  };

  const createInternalRole = async (event) => {
    event.preventDefault();
    const requiredSkills = roleForm.required_skills.split(/[,\n]/).map((skill) => skill.trim()).filter(Boolean);
    if (!requiredSkills.length) {
      setError("Enter at least one required skill.");
      return;
    }
    setRoleSaving(true);
    setError("");
    setNotice("");
    try {
      await peopleGrowthAPI.createInternalRole({ ...roleForm, required_skills: requiredSkills });
      setRoleForm({ title: "", department: "", location: "", description: "", required_skills: "" });
      setShowRoleForm(false);
      setNotice("Internal role added. It is not published to public careers.");
      await loadData();
    } catch (requestError) {
      const detail = requestError?.response?.data?.detail;
      setError(typeof detail === "string" ? detail : "Could not add the role. Check the fields and try again.");
    } finally {
      setRoleSaving(false);
    }
  };

  const removeInternalRole = async (match) => {
    if (!window.confirm(`Remove "${match.title}" from internal role matches?`)) return;
    setError("");
    try {
      await peopleGrowthAPI.deleteInternalRole(match.role_id);
      setNotice("Internal role removed.");
      await loadData();
    } catch (requestError) {
      setError(getError(requestError));
    }
  };

  const createObjective = async (event) => {
    event.preventDefault();
    const keyResults = objectiveForm.key_results
      .split(/\r?\n/)
      .map((text) => text.trim())
      .filter(Boolean)
      .map((text) => ({ text, progress: 0 }));
    if (!keyResults.length) {
      setError("Add at least one key result, with one result per line.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      await peopleGrowthAPI.createObjective({
        ...objectiveForm,
        owner_user_id: Number(objectiveForm.owner_user_id) || undefined,
        key_results: keyResults,
      });
      setObjectiveForm((current) => ({ ...current, title: "", description: "", owner_user_id: "", key_results: "" }));
      setNotice("Objective created.");
      await loadData();
    } catch (requestError) {
      setError(getError(requestError));
    } finally {
      setSaving(false);
    }
  };

  const saveKeyResult = async (objective, index) => {
    const progress = Number(progressDrafts[`${objective.id}:${index}`] ?? objective.key_results[index].progress);
    const keyResults = objective.key_results.map((item, itemIndex) =>
      itemIndex === index ? { ...item, progress } : item
    );
    setError("");
    try {
      await peopleGrowthAPI.updateObjective(objective.id, {
        key_results: keyResults,
        status: keyResults.every((item) => item.progress === 100) ? "completed" : "active",
      });
      setNotice("Key result progress saved.");
      await loadData();
    } catch (requestError) {
      setError(getError(requestError));
    }
  };

  const sendFeedback = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      await peopleGrowthAPI.createFeedback({
        ...feedbackForm,
        subject_user_id: Number(feedbackForm.subject_user_id),
      });
      setFeedbackForm({ subject_user_id: "", feedback_type: "continuous", message: "" });
      setNotice("Feedback shared with your colleague.");
      await loadData();
    } catch (requestError) {
      setError(getError(requestError));
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="mx-auto max-w-6xl space-y-6">
      <header className="rounded-3xl bg-gradient-to-br from-indigo-700 via-violet-700 to-fuchsia-700 p-6 text-white shadow-lg sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-100">People · Growth</p>
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">Talent & growth marketplace</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-indigo-100">
          Build a living skills profile, discover open internal roles, track measurable objectives, and share continuous or 360° feedback.
        </p>
        <div className="mt-5 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-white/15 px-3 py-1.5">{skillCount} skills in view</span>
          <span className="rounded-full bg-white/15 px-3 py-1.5">{objectivesInProgress} active objectives</span>
          <span className="rounded-full bg-white/15 px-3 py-1.5">{matches.length} open role matches</span>
        </div>
      </header>

      {error && <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">{error}</div>}
      {notice && <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{notice}</div>}

      <nav className="flex gap-2 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-2" aria-label="People growth sections">
        {panels.map((panel) => (
          <button
            key={panel}
            type="button"
            onClick={() => setActivePanel(panel)}
            className={`shrink-0 rounded-xl px-4 py-2 text-sm font-medium ${activePanel === panel ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"}`}
          >
            {panel}
          </button>
        ))}
      </nav>

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">Loading people data…</div>
      ) : (
        <>
          {activePanel === panels[0] && (
            <div className="grid gap-5 lg:grid-cols-2">
              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <SectionTitle icon={Sparkles} title={canManage ? "Company skills directory" : "My skills profile"} detail="Add skills and proficiency to power internal role matching." />
                <form onSubmit={addSkill} className={`grid gap-3 ${canManage ? "sm:grid-cols-[1fr_1fr_140px_auto]" : "sm:grid-cols-[1fr_140px_auto]"}`}>
                  {canManage && (
                    <select className={inputClass} aria-label="Employee for skill profile" value={skillForm.user_id} onChange={(event) => setSkillForm({ ...skillForm, user_id: event.target.value })}>
                      <option value="">My profile</option>
                      {colleagues.map((person) => <option key={person.id} value={person.id}>{person.name}</option>)}
                    </select>
                  )}
                  <input className={inputClass} aria-label="Skill name" placeholder="e.g. Payroll compliance" value={skillForm.name} onChange={(event) => setSkillForm({ ...skillForm, name: event.target.value })} required maxLength={100} />
                  <select className={inputClass} aria-label="Skill proficiency" value={skillForm.proficiency} onChange={(event) => setSkillForm({ ...skillForm, proficiency: event.target.value })}>
                    <option value="1">Beginner</option><option value="2">Developing</option><option value="3">Proficient</option><option value="4">Advanced</option><option value="5">Expert</option>
                  </select>
                  <button disabled={saving} className="inline-flex items-center justify-center gap-1 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"><Plus size={16} /> Add</button>
                  <label className="flex items-center gap-2 text-sm text-slate-600 sm:col-span-3">
                    <input type="checkbox" checked={skillForm.interested_in_learning} onChange={(event) => setSkillForm({ ...skillForm, interested_in_learning: event.target.checked })} />
                    I want learning suggestions for this skill
                  </label>
                </form>
                <ul className="mt-4 divide-y divide-slate-100">
                  {skills.map((skill) => (
                    <li key={skill.id} className="flex items-center justify-between gap-3 py-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-800">{skill.name}</p>
                        <p className="text-xs text-slate-500">
                          {skill.employee_name && canManage ? `${skill.employee_name} · ` : ""}
                          {["", "Beginner", "Developing", "Proficient", "Advanced", "Expert"][skill.proficiency]}
                          {skill.interested_in_learning ? " · Learning interest" : ""}
                        </p>
                      </div>
                      <button type="button" aria-label={`Remove ${skill.name}`} onClick={() => deleteSkill(skill)} className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"><Trash2 size={15} /></button>
                    </li>
                  ))}
                  {!skills.length && <li className="py-5 text-sm text-slate-500">Your skill profile is empty. Add a skill to get started.</li>}
                </ul>
              </section>

              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <SectionTitle icon={BriefcaseBusiness} title="Internal role matches" detail="Compare your skills with custom internal roles and open job requirements." />
                {canManage && (
                  <div className="mb-4">
                    <button type="button" onClick={() => setShowRoleForm((open) => !open)} aria-expanded={showRoleForm} className="inline-flex items-center gap-1 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white">
                      <Plus size={16} /> {showRoleForm ? "Cancel" : "Add custom role"}
                    </button>
                    {showRoleForm && (
                      <form onSubmit={createInternalRole} className="mt-3 grid gap-3 rounded-xl border border-indigo-100 bg-indigo-50/50 p-4">
                        <p className="text-xs text-slate-600">Internal only. This does not create a public job opening or post to social media.</p>
                        <label className="text-xs text-slate-600">Role title
                          <input className={`${inputClass} mt-1`} value={roleForm.title} onChange={(event) => setRoleForm({ ...roleForm, title: event.target.value })} required minLength={2} maxLength={200} />
                        </label>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <label className="text-xs text-slate-600">Department
                            <input className={`${inputClass} mt-1`} value={roleForm.department} onChange={(event) => setRoleForm({ ...roleForm, department: event.target.value })} maxLength={100} />
                          </label>
                          <label className="text-xs text-slate-600">Location
                            <input className={`${inputClass} mt-1`} value={roleForm.location} onChange={(event) => setRoleForm({ ...roleForm, location: event.target.value })} maxLength={150} />
                          </label>
                        </div>
                        <label className="text-xs text-slate-600">Required skills, separated by commas or new lines
                          <textarea className={`${inputClass} mt-1`} rows={3} placeholder="React, Python, SQL" value={roleForm.required_skills} onChange={(event) => setRoleForm({ ...roleForm, required_skills: event.target.value })} required />
                        </label>
                        <label className="text-xs text-slate-600">Description (optional)
                          <textarea className={`${inputClass} mt-1`} rows={2} value={roleForm.description} onChange={(event) => setRoleForm({ ...roleForm, description: event.target.value })} maxLength={5000} />
                        </label>
                        <button disabled={roleSaving} className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">{roleSaving ? "Adding…" : "Add internal role"}</button>
                      </form>
                    )}
                  </div>
                )}
                <ul className="space-y-3">
                  {matches.map((match) => (
                    <li key={`${match.source}-${match.role_id ?? match.job_id}`} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-semibold text-slate-800">{match.title}</h3>
                          <p className="mt-1 text-xs text-slate-500">{[match.department, match.location, match.employment_type].filter(Boolean).join(" · ") || "Company opportunity"}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="rounded-full bg-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-700">{match.match_percent}%</span>
                          {canManage && match.source === "internal" && <button type="button" aria-label={`Remove role ${match.title}`} onClick={() => removeInternalRole(match)} className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"><Trash2 size={15} /></button>}
                        </div>
                      </div>
                      {match.description && <p className="mt-2 whitespace-pre-wrap text-xs text-slate-600">{match.description}</p>}
                      <p className="mt-2 text-xs text-slate-600">{match.matched_skills.length ? `Matched: ${match.matched_skills.join(", ")}` : "No matching skills yet."}</p>
                      {match.skill_gap_suggestions?.length > 0 && (
                        <div className="mt-3 flex flex-wrap items-center gap-1.5">
                          <span className="mr-1 text-[11px] text-slate-500">{match.source === "internal" ? "Missing:" : "Explore:"}</span>
                          {match.skill_gap_suggestions.map((topic) => (
                            match.source === "internal" ? (
                              <span key={topic} className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-800">{topic}</span>
                            ) : (
                              <button key={topic} type="button" onClick={() => addLearningInterest(topic)} className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-medium capitalize text-amber-800 hover:bg-amber-100">
                                + {topic}
                              </button>
                            )
                          ))}
                        </div>
                      )}
                      <p className="mt-1 text-[11px] text-slate-400">{match.note}</p>
                    </li>
                  ))}
                  {!matches.length && <li className="rounded-xl border border-dashed border-slate-200 p-5 text-sm text-slate-500">No open roles found. Check back when new openings are posted.</li>}
                </ul>
                <div className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                  <BookOpen size={16} className="mt-0.5 shrink-0" />
                  Learning interests are visible in your profile; connect training resources to publish course recommendations.
                </div>
              </section>
            </div>
          )}

          {activePanel === panels[1] && (
            <div className="grid gap-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
              <form onSubmit={createObjective} className="h-fit space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <SectionTitle icon={Check} title="Create an objective" detail="Set a time-bound goal and measurable key results." />
                <input className={inputClass} placeholder="Objective title" value={objectiveForm.title} onChange={(event) => setObjectiveForm({ ...objectiveForm, title: event.target.value })} minLength={2} maxLength={200} required />
                {canManage && (
                  <label className="block text-xs text-slate-500">Assign objective to
                    <select className={`${inputClass} mt-1`} value={objectiveForm.owner_user_id} onChange={(event) => setObjectiveForm({ ...objectiveForm, owner_user_id: event.target.value })}>
                      <option value="">Myself</option>
                      {colleagues.map((person) => <option key={person.id} value={person.id}>{person.name}</option>)}
                    </select>
                  </label>
                )}
                <textarea className={inputClass} rows={2} placeholder="Description (optional)" value={objectiveForm.description} onChange={(event) => setObjectiveForm({ ...objectiveForm, description: event.target.value })} maxLength={5000} />
                <div className="grid grid-cols-2 gap-3">
                  <label className="text-xs text-slate-500">Start<input className={`${inputClass} mt-1`} type="date" value={objectiveForm.period_start} onChange={(event) => setObjectiveForm({ ...objectiveForm, period_start: event.target.value })} required /></label>
                  <label className="text-xs text-slate-500">Due<input className={`${inputClass} mt-1`} type="date" value={objectiveForm.period_end} onChange={(event) => setObjectiveForm({ ...objectiveForm, period_end: event.target.value })} required /></label>
                </div>
                <label className="block text-xs text-slate-500">Key results — one per line
                  <textarea className={`${inputClass} mt-1`} rows={4} placeholder={"Reduce payroll corrections to under 2%\nComplete advanced Excel training"} value={objectiveForm.key_results} onChange={(event) => setObjectiveForm({ ...objectiveForm, key_results: event.target.value })} required />
                </label>
                <button disabled={saving} className="w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50">Create objective</button>
              </form>

              <section className="space-y-3">
                {objectives.map((objective) => (
                  <article key={objective.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-indigo-600">{objective.owner_name} · {objective.status}</p>
                        <h3 className="mt-1 font-semibold text-slate-900">{objective.title}</h3>
                        <p className="mt-1 text-xs text-slate-500">{objective.period_start} — {objective.period_end}</p>
                      </div>
                      <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-semibold text-indigo-700">{objective.progress}%</span>
                    </div>
                    {objective.description && <p className="mt-3 text-sm text-slate-600">{objective.description}</p>}
                    <ul className="mt-4 space-y-3">
                      {objective.key_results.map((result, index) => {
                        const fieldId = `${objective.id}:${index}`;
                        return (
                          <li key={fieldId} className="rounded-xl bg-slate-50 p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-sm text-slate-700">{result.text}</span>
                              <div className="flex items-center gap-2">
                                <input aria-label={`Progress for ${result.text}`} type="number" min="0" max="100" className="w-20 rounded-lg border border-slate-200 px-2 py-1 text-sm" value={progressDrafts[fieldId] ?? result.progress} onChange={(event) => setProgressDrafts({ ...progressDrafts, [fieldId]: event.target.value })} />
                                <span className="text-xs text-slate-500">%</span>
                                <button type="button" onClick={() => saveKeyResult(objective, index)} className="rounded-lg bg-white p-2 text-indigo-600 shadow-sm" aria-label="Save key result progress"><Check size={15} /></button>
                              </div>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </article>
                ))}
                {!objectives.length && <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">No objectives yet. Create an objective to start tracking progress.</div>}
              </section>
            </div>
          )}

          {activePanel === panels[2] && (
            <div className="grid gap-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
              <form onSubmit={sendFeedback} className="h-fit space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <SectionTitle icon={MessageSquareText} title="Share feedback" detail="Send named continuous feedback or a 360° review note." />
                <label className="block text-xs text-slate-500">Colleague
                  <select className={`${inputClass} mt-1`} value={feedbackForm.subject_user_id} onChange={(event) => setFeedbackForm({ ...feedbackForm, subject_user_id: event.target.value })} required>
                    <option value="">Select a colleague</option>
                    {colleagues.map((person) => <option key={person.id} value={person.id}>{person.name}{person.designation ? ` · ${person.designation}` : ""}</option>)}
                  </select>
                </label>
                <label className="block text-xs text-slate-500">Feedback type
                  <select className={`${inputClass} mt-1`} value={feedbackForm.feedback_type} onChange={(event) => setFeedbackForm({ ...feedbackForm, feedback_type: event.target.value })}>
                    <option value="continuous">Continuous feedback</option><option value="360">360° feedback</option>
                  </select>
                </label>
                <textarea className={inputClass} rows={5} placeholder="Keep feedback specific, respectful, and actionable." value={feedbackForm.message} onChange={(event) => setFeedbackForm({ ...feedbackForm, message: event.target.value })} minLength={5} maxLength={5000} required />
                <p className="text-xs text-slate-500">Feedback is attributed to you and visible to the recipient and HR administrators.</p>
                <button disabled={saving || !colleagues.length} className="w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50">Share feedback</button>
              </form>

              <section className="space-y-3">
                <SectionTitle icon={Users} title="Feedback timeline" detail="Feedback you sent or received, plus team feedback for HR." />
                {feedback.map((item) => (
                  <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-800">{item.author_user_id === user.id ? `To ${item.subject_name}` : `From ${item.author_name}`}</p>
                      <span className="rounded-full bg-violet-50 px-2.5 py-1 text-xs font-medium text-violet-700">{item.feedback_type === "360" ? "360°" : "Continuous"}</span>
                    </div>
                    <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600">{item.message}</p>
                    <p className="mt-3 text-xs text-slate-400">{new Date(item.created_at).toLocaleString()}</p>
                  </article>
                ))}
                {!feedback.length && <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">No feedback shared yet.</div>}
              </section>
            </div>
          )}
        </>
      )}
      <p className="flex items-center gap-1 text-xs text-slate-400"><ChevronRight size={14} /> Custom roles use exact skill names; job openings use keyword matches. Suggestions are not qualifications.</p>
    </main>
  );
}

PeopleGrowth.propTypes = {
  initialPanel: PropTypes.oneOf(panels),
};

export default PeopleGrowth;
