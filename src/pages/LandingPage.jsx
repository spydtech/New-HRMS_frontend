import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import {
  ArrowDown, ArrowRight, BarChart3, BriefcaseBusiness, CalendarDays, Check,
  ChevronDown, ChevronRight, CircleDollarSign, ClipboardList, Clock3, FileText, FolderKanban,
  HeartHandshake, Layers3, Mail, Menu, MessageSquare, Phone, ShieldCheck, Sparkles,
  Target, Users, X,
} from "lucide-react";
import logo from "../assets/logo/RubicHR-logo.png";
import { API_URL } from "../services/api";

const CONTACT_EMAIL = "sales@spyd-tech.com";
const CONTACT_PHONE = "63011307579";

const MODULES = [
  { icon: Users, name: "Core HR", eyebrow: "YOUR PEOPLE, CONNECTED", headline: "One clear view of your organisation.", description: "Keep employee information, departments and organisational details together, so your team can find the right information when they need it.", features: ["Employee directory and profiles", "Departments and organisation", "Employee documents"], rows: ["Employee directory", "Organisation structure", "Documents & details"], color: "indigo" },
  { icon: CircleDollarSign, name: "Payroll", eyebrow: "PAYROLL & COMPENSATION", headline: "Bring clarity to every pay cycle.", description: "Manage payroll runs, review summaries and make payslips available to your employees from one workspace.", features: ["Payroll runs and summaries", "Payslips and settlements", "Salary and compensation details"], rows: ["Payroll dashboard", "Run payroll", "Payslips & settlements"], color: "blue" },
  { icon: Clock3, name: "Attendance", eyebrow: "TIME & ATTENDANCE", headline: "Know when work happens.", description: "Give employees an attendance workspace and help HR review attendance records, reports and location information.", features: ["Employee attendance records", "Attendance reports", "Employee location workspace"], rows: ["Attendance overview", "Employee attendance", "Attendance report"], color: "teal" },
  { icon: CalendarDays, name: "Leave & holidays", eyebrow: "TIME OFF", headline: "Make time off easier for everyone.", description: "Employees can check balances and submit leave requests while HR reviews requests and manages company holidays.", features: ["Leave requests and balances", "HR review and approvals", "Company holiday calendar"], rows: ["Leave balance", "Leave requests", "Holiday calendar"], color: "amber" },
  { icon: BriefcaseBusiness, name: "Hiring & onboarding", eyebrow: "FROM APPLICATION TO TEAM", headline: "Build your team with confidence.", description: "Organise job openings and applications, coordinate the hiring journey and manage employee onboarding.", features: ["Job openings and applications", "Interview and offer workflows", "Employee onboarding"], rows: ["Job openings", "Applications", "Onboarding"], color: "violet" },
  { icon: Users, name: "Employee self-service", eyebrow: "EMPLOYEE EXPERIENCE", headline: "A workspace for every employee.", description: "Give employees a convenient place for their profile, leave, attendance, payslips and company information.", features: ["Personal profile and ID card", "Leave, attendance and payslips", "Company information"], rows: ["My profile", "My leave & attendance", "My payslips"], color: "blue" },
  { icon: Target, name: "Performance & OKRs", eyebrow: "GROWTH & FEEDBACK", headline: "Turn conversations into progress.", description: "Record performance reviews, create objectives with measurable key results and share named continuous or 360° feedback.", features: ["Performance reviews", "Objectives and key results", "Continuous and 360° feedback"], rows: ["Performance reviews", "Objectives & key results", "Feedback"], color: "rose" },
  { icon: Sparkles, name: "Skills & talent", eyebrow: "INTERNAL GROWTH", headline: "See the skills already on your team.", description: "Build skills profiles, explore internal roles and discover suggested topics for learning based on role requirements.", features: ["Employee skills profiles", "Internal role matches", "Learning interests"], rows: ["Skills profile", "Internal role matches", "Learning interests"], color: "violet" },
  { icon: BarChart3, name: "People analytics", eyebrow: "PEOPLE INSIGHTS", headline: "Make room for better decisions.", description: "Review headcount, hiring pace, department information and workload signals with context about the data behind them.", features: ["Headcount and hiring pace", "Department snapshots", "Workload and review signals"], rows: ["Workforce overview", "Department snapshot", "Data notes"], color: "teal" },
  { icon: Sparkles, name: "AI HR assistant", eyebrow: "ANSWERS, MADE SIMPLER", headline: "Help is part of the workspace.", description: "Employees can ask supported workspace questions about their leave and more; HR can explore supported company workforce questions.", features: ["Personal leave and attendance questions", "Supported HR workforce questions", "Policy search when configured"], rows: ["Ask about leave", "Workspace questions", "Policy search"], color: "indigo" },
  { icon: FolderKanban, name: "Projects & teams", eyebrow: "KEEP WORK MOVING", headline: "Bring people and projects together.", description: "Organise projects, teams, clients and tickets so work and the people behind it are easier to follow.", features: ["Projects and project dashboard", "Teams and clients", "Project tickets"], rows: ["Projects", "Teams & clients", "Project tickets"], color: "blue" },
  { icon: MessageSquare, name: "Communication", eyebrow: "STAY IN THE LOOP", headline: "Keep conversations close to work.", description: "Connect with your team through available chat and company posts, alongside events and activities.", features: ["Workplace chat", "Company posts", "Events and activities"], rows: ["Chat", "Company posts", "Events & activities"], color: "teal" },
  { icon: FileText, name: "Reports & accounts", eyebrow: "FINANCIAL VISIBILITY", headline: "Keep the details in reach.", description: "Review invoice and expense reports and manage account payments, expenses and invoices.", features: ["Invoice and expense reports", "Account payments", "Account expenses and invoices"], rows: ["Reports", "Payments & expenses", "Invoices"], color: "amber" },
  { icon: HeartHandshake, name: "Recognition & support", eyebrow: "A BETTER WORKPLACE", headline: "Make space for the human side.", description: "Share appreciation and help teams manage support requests, tickets and assets.", features: ["Employee appreciation", "Support and tickets", "Asset management"], rows: ["Appreciation", "Tickets & support", "Assets"], color: "rose" },
  { icon: ShieldCheck, name: "Administration", eyebrow: "CONTROL YOUR WORKSPACE", headline: "Set up your organisation your way.", description: "Manage company settings, users, roles and subscriptions with access based on the permissions assigned to each account.", features: ["Company and user settings", "Roles and permissions", "Subscription management"], rows: ["Company settings", "Users & roles", "Subscription"], color: "indigo" },
];

const accents = {
  indigo: "bg-indigo-100 text-indigo-700",
  blue: "bg-blue-100 text-blue-700",
  teal: "bg-teal-100 text-teal-700",
  amber: "bg-amber-100 text-amber-700",
  violet: "bg-violet-100 text-violet-700",
  rose: "bg-rose-100 text-rose-700",
};

const previews = {
  "Core HR": { title: "People directory", subtitle: "Your organisation at a glance", cards: ["Employee profiles", "Teams & departments"], items: [["People", "View employee profiles"], ["Organisation", "Browse departments"], ["Documents", "Find employee records"]] },
  Payroll: { title: "Payroll workspace", subtitle: "A clearer view of your pay cycle", cards: ["Payroll runs", "Employee payslips"], items: [["Pay cycle", "Review payroll"], ["Salary details", "Manage compensation"], ["Payslips", "View employee payslips"]] },
  Attendance: { title: "Attendance overview", subtitle: "Follow your team's attendance", cards: ["Attendance records", "Time reports"], items: [["Daily attendance", "Review records"], ["Employee attendance", "Browse activity"], ["Attendance report", "Explore reports"]] },
  "Leave & holidays": { title: "Time off", subtitle: "Keep leave and holidays in view", cards: ["Leave balances", "Company holidays"], items: [["My leave", "Check your balance"], ["Requests", "Review time off"], ["Holidays", "View the calendar"]] },
  "Hiring & onboarding": { title: "Hiring workspace", subtitle: "From opening to onboarding", cards: ["Open roles", "Applications"], items: [["Job openings", "Manage opportunities"], ["Candidates", "Review applications"], ["Onboarding", "Welcome new employees"]] },
  "Employee self-service": { title: "My workspace", subtitle: "Your everyday essentials", cards: ["My profile", "My payslips"], items: [["My details", "View your profile"], ["Time off", "Check leave and attendance"], ["Payslips", "Access your documents"]] },
  "Performance & OKRs": { title: "Performance & goals", subtitle: "Connect feedback with progress", cards: ["Objectives", "Feedback"], items: [["Goals", "Track key results"], ["Reviews", "See performance reviews"], ["Feedback", "Share a conversation"]] },
  "Skills & talent": { title: "Talent workspace", subtitle: "Explore your next opportunity", cards: ["Skills profile", "Internal roles"], items: [["My skills", "Build your profile"], ["Role matches", "Explore opportunities"], ["Learning", "Save your interests"]] },
  "People analytics": { title: "Workforce insights", subtitle: "See the context behind your people data", cards: ["Headcount", "Department insights"], items: [["Overview", "Explore workforce data"], ["Departments", "Review team snapshots"], ["Data notes", "Understand the context"]] },
  "AI HR assistant": { title: "HR assistant", subtitle: "Ask a supported workspace question", cards: ["Personal questions", "HR insights"], items: [["Leave", "How much leave do I have?"], ["Attendance", "Show my attendance"], ["Workforce", "Explore HR questions"]] },
  "Projects & teams": { title: "Projects workspace", subtitle: "Keep your work connected", cards: ["Projects", "Teams"], items: [["Projects", "Browse project work"], ["Teams & clients", "See who's involved"], ["Tickets", "Follow project requests"]] },
  Communication: { title: "Team communication", subtitle: "Stay connected at work", cards: ["Team chat", "Company posts"], items: [["Messages", "Connect with colleagues"], ["Posts", "See company updates"], ["Activities", "Explore events"]] },
  "Reports & accounts": { title: "Reports & accounts", subtitle: "Your financial details in one place", cards: ["Invoice reports", "Expense reports"], items: [["Reports", "Review invoices and expenses"], ["Payments", "Manage account payments"], ["Accounts", "View expenses and invoices"]] },
  "Recognition & support": { title: "Workplace support", subtitle: "Celebrate people and resolve requests", cards: ["Appreciation", "Support tickets"], items: [["Recognition", "Share appreciation"], ["Support", "Follow requests"], ["Assets", "Manage assigned assets"]] },
  Administration: { title: "Workspace settings", subtitle: "Manage your organisation", cards: ["Users & roles", "Company settings"], items: [["Organisation", "Manage company details"], ["Access", "Review roles and permissions"], ["Subscription", "View your plan"]] },
};

const navItems = [
  ["For customers", "#customers"],
  ["For investors", "#investors"],
  ["Contact", "#contact"],
];

function ModuleMenu({ mobile, onNavigate }) {
  const menuRef = useRef(null);

  useEffect(() => {
    const handlePointerDown = (event) => {
      const menu = menuRef.current;
      if (menu?.open && !menu.contains(event.target)) menu.open = false;
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  const closeMenu = (event) => {
    event.currentTarget.closest("details").removeAttribute("open");
    if (onNavigate) onNavigate();
  };

  return (
    <details
      ref={menuRef}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.stopPropagation();
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary").focus();
        }
      }}
    >
      <summary className={`flex cursor-pointer list-none items-center justify-between gap-1.5 font-semibold text-slate-700 transition hover:text-indigo-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600 ${mobile ? "rounded-lg px-3 py-3 text-sm hover:bg-white/60" : "py-3 text-sm"}`}>
        Modules <ChevronDown size={16} aria-hidden="true" />
      </summary>
      <div
        style={mobile
          ? { maxHeight: "min(15rem, calc(100vh - 11rem))", backgroundColor: "rgba(255, 255, 255, 0.97)" }
          : { width: "min(440px, calc(100vw - 2rem))", maxHeight: "calc(100vh - 6rem)", backgroundColor: "rgba(255, 255, 255, 0.97)" }}
        className={mobile ? "overflow-y-auto rounded-2xl border border-white/80 p-2" : "absolute left-0 top-full overflow-y-auto rounded-2xl border border-white/80 p-3 shadow-2xl shadow-indigo-950/15 backdrop-blur-xl"}
      >
        <a href="#modules" onClick={closeMenu} style={{ minHeight: "44px" }} className="flex items-center rounded-xl px-3 py-2 text-sm font-bold text-indigo-700 hover:bg-indigo-50">Explore all modules</a>
        <div className={mobile ? "" : "grid grid-cols-2"}>
          {MODULES.map((module, index) => (
            <a key={module.name} href={`#module-${index + 1}`} onClick={closeMenu} style={{ minHeight: "44px" }} className="flex items-center rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-indigo-50 hover:text-indigo-700">
              {module.name}
            </a>
          ))}
        </div>
      </div>
    </details>
  );
}

ModuleMenu.propTypes = {
  mobile: PropTypes.bool,
  onNavigate: PropTypes.func,
};

function ModulePreview({ module }) {
  const Icon = module.icon;
  const preview = previews[module.name];
  return (
    <figure className="rounded-[28px] border border-white/80 bg-white/50 p-3 shadow-[0_24px_70px_-35px_rgba(29,41,95,0.35)] backdrop-blur-xl sm:p-6">
      <div className="overflow-hidden rounded-2xl border border-white bg-[#f8faff] shadow-xl shadow-indigo-950/10">
        <div className="flex items-center justify-between border-b border-slate-100 bg-white px-4 py-3">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-rose-300" /><span className="h-2 w-2 rounded-full bg-amber-300" /><span className="h-2 w-2 rounded-full bg-emerald-300" />
          </div>
          <span className="rounded-md bg-slate-50 px-3 py-1 text-[10px] font-semibold text-slate-400">RubicHR / {module.name}</span>
          <span className="h-5 w-5 rounded-full bg-indigo-100" aria-hidden="true" />
        </div>
        <div className="grid grid-cols-[44px_minmax(0,1fr)] sm:grid-cols-[58px_minmax(0,1fr)]">
          <div className="flex flex-col items-center gap-4 border-r border-slate-100 bg-white py-5" aria-hidden="true">
            <span className="mb-2 flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white">R</span>
            <Layers3 size={16} className="text-slate-300" />
            <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${accents[module.color]}`}><Icon size={16} /></span>
            <CalendarDays size={16} className="text-slate-300" />
            <FileText size={16} className="text-slate-300" />
          </div>
          <div className="min-w-0 p-4 sm:p-6">
            <div className="flex items-start justify-between gap-2">
              <div><p className="text-[10px] font-semibold uppercase tracking-wider text-indigo-600">Workspace overview</p><p className="mt-1 text-base font-bold text-slate-900 sm:text-lg">{preview.title}</p><p className="mt-1 text-[11px] text-slate-500">{preview.subtitle}</p></div>
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${accents[module.color]}`}><Icon size={17} aria-hidden="true" /></span>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2">
              {preview.cards.map((card, index) => <div key={card} className="rounded-xl border border-slate-100 bg-white p-3 shadow-sm"><span className={`mb-2 block h-1 w-6 rounded-full ${index === 0 ? "bg-indigo-400" : "bg-cyan-400"}`} /><p className="text-[10px] font-semibold text-slate-700 sm:text-xs">{card}</p><p className="mt-1 text-[10px] text-slate-400">Explore workspace</p></div>)}
            </div>
            <div className="mt-3 rounded-xl border border-slate-100 bg-white px-3">
              <p className="border-b border-slate-100 py-2.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">At a glance</p>
              {preview.items.map(([label, detail]) => <div key={label} className="flex items-center justify-between gap-2 border-b border-slate-50 py-2.5 last:border-0"><div className="min-w-0"><p className="text-[11px] font-bold text-slate-700">{label}</p><p className="truncate text-[10px] text-slate-400">{detail}</p></div><ChevronRight size={13} className="shrink-0 text-slate-300" aria-hidden="true" /></div>)}
            </div>
          </div>
        </div>
      </div>
      <figcaption className="px-2 pt-3 text-xs text-slate-600">Illustrative {module.name} preview, not a product screenshot. Actual screens may vary.</figcaption>
    </figure>
  );
}

ModulePreview.propTypes = {
  module: PropTypes.shape({
    icon: PropTypes.elementType.isRequired,
    name: PropTypes.string.isRequired,
    color: PropTypes.string.isRequired,
  }).isRequired,
};

function ContactForm({ kind }) {
  const [values, setValues] = useState({ name: "", email: "", company: "", message: "" });
  const [status, setStatus] = useState("idle");
  const isInvestor = kind === "investor";
  const update = (event) => {
    const { name, value, required } = event.target;
    event.target.setCustomValidity(required && !value.trim() ? "Please enter a value." : "");
    setValues((current) => ({ ...current, [name]: value }));
    setStatus((current) => current === "sending" ? current : "idle");
  };
  const submit = async (event) => {
    event.preventDefault();
    setStatus("sending");
    try {
      const response = await fetch(`${API_URL}/website/enquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, ...Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.trim()])) }),
      });
      if (!response.ok) throw new Error(`Enquiry submission failed (${response.status})`);
      setValues({ name: "", email: "", company: "", message: "" });
      setStatus("success");
    } catch (error) {
      console.error("Could not submit enquiry:", error);
      setStatus("error");
    }
  };
  const field = "mt-1.5 w-full rounded-xl border border-white/90 bg-white/80 px-3.5 py-3 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

  return (
    <form onSubmit={submit} className="space-y-4 rounded-3xl border border-white/80 bg-white/90 p-6 text-slate-900 shadow-xl shadow-indigo-950/10 backdrop-blur-xl sm:p-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">{isInvestor ? "Investor enquiry" : "Customer enquiry"}</p>
        <h3 className="mt-2 text-xl font-bold text-slate-900">{isInvestor ? "Start a conversation." : "Tell us what your team needs."}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-500">Send your enquiry directly to the RubicHR team.</p>
      </div>
      <fieldset disabled={status === "sending"} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-xs font-semibold text-slate-600">Name <input className={field} name="name" value={values.name} onChange={update} autoComplete="name" maxLength={100} required /></label>
        <label className="text-xs font-semibold text-slate-600">Email <input className={field} name="email" type="email" value={values.email} onChange={update} autoComplete="email" maxLength={254} required /></label>
      </div>
      <label className="block text-xs font-semibold text-slate-600">Company or organisation <span className="font-normal text-slate-400">(optional)</span><input className={field} name="company" value={values.company} onChange={update} autoComplete="organization" maxLength={150} /></label>
      <label className="block text-xs font-semibold text-slate-600">{isInvestor ? "Tell us about your interest" : "How can we help?"}<textarea className={`${field} min-h-[110px] resize-y`} name="message" value={values.message} onChange={update} maxLength={2000} required /></label>
      </fieldset>
      <button type="submit" disabled={status === "sending"} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-indigo-700 disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
        <Mail size={16} aria-hidden="true" /> {status === "sending" ? "Sending..." : "Send enquiry"}
      </button>
      {status === "success" && <p role="status" className="text-sm text-emerald-700">Thank you. Your enquiry has been sent.</p>}
      {status === "error" && <p role="alert" className="text-sm text-rose-700">Could not send your enquiry. Please try again or email <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>}
    </form>
  );
}

ContactForm.propTypes = { kind: PropTypes.oneOf(["customer", "investor"]).isRequired };

export default function LandingPage() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView();
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      <header
        className="sticky top-0 z-50 border-b border-white/70 bg-white/80 shadow-sm shadow-indigo-950/5 backdrop-blur-xl"
        onKeyDown={(event) => {
          if (event.key === "Escape" && mobileOpen) {
            setMobileOpen(false);
            event.currentTarget.querySelector('button[aria-controls="landing-mobile-menu"]').focus();
          }
        }}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">
          <Link to="/" aria-label="RubicHR home" className="flex shrink-0 items-center gap-2">
            <img src={logo} alt="" className="h-12 w-auto object-contain" />
            <span className="text-lg font-extrabold tracking-tight text-slate-900">Rubic<span className="text-indigo-600">HR</span></span>
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
            <ModuleMenu />
            {navItems.map(([label, href]) => <a key={href} href={href} className="text-sm font-semibold text-slate-600 transition hover:text-indigo-600">{label}</a>)}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <Link to="/login" className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-indigo-600">Sign in</Link>
            <a href="#customers" className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-700">Talk to us <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
          <button type="button" className="rounded-lg p-2 text-slate-700 lg:hidden" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} aria-controls="landing-mobile-menu" onClick={() => setMobileOpen((open) => !open)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {mobileOpen && (
          <nav id="landing-mobile-menu" aria-label="Mobile navigation" style={{ maxHeight: "calc(100vh - 5rem)" }} className="overflow-y-auto border-t border-white/70 bg-white/90 px-5 py-3 backdrop-blur-xl lg:hidden">
            <ModuleMenu mobile onNavigate={() => setMobileOpen(false)} />
            {navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">{label}</a>)}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <a href="#customers" onClick={() => setMobileOpen(false)} className="rounded-xl bg-indigo-600 px-4 py-3 text-center text-sm font-bold text-white">Talk to us</a>
              <Link to="/login" onClick={() => setMobileOpen(false)} className="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-bold text-slate-700">Sign in</Link>
            </div>
          </nav>
        )}
      </header>

      <main>
        <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-[#f7f8ff] to-cyan-50 px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-24">
          <div className="pointer-events-none absolute -right-36 -top-32 h-96 w-96 rounded-full bg-indigo-200/60 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-cyan-100/70 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-4 py-2 text-xs font-bold text-indigo-700"><Sparkles size={14} aria-hidden="true" /> A better workplace starts here</span>
              <h1 className="mt-6 max-w-xl text-5xl font-extrabold leading-[1.07] tracking-[-0.045em] text-slate-950 sm:text-6xl xl:text-7xl">Your people work better <span className="text-indigo-600">together.</span></h1>
              <p className="mt-6 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">From the first application to the next payday, bring your people, everyday HR and growing business into one connected workspace.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#customers" className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700">Talk to our team <ArrowRight size={16} aria-hidden="true" /></a>
                <a href="#modules" className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700">See the modules <ArrowDown size={16} aria-hidden="true" /></a>
              </div>
              <p className="mt-6 text-sm text-slate-500">Interested in investing? <a href="#investors" className="font-bold text-indigo-700 underline decoration-indigo-200 underline-offset-4 hover:text-indigo-900">Connect with us</a></p>
            </div>
            <figure className="rounded-[28px] border border-white/90 bg-white/50 p-2.5 shadow-[0_28px_90px_-40px_rgba(46,45,150,0.5)] backdrop-blur-xl sm:p-4">
              <div className="overflow-hidden rounded-2xl border border-slate-100 bg-slate-50">
                <div className="flex items-center gap-1.5 border-b border-slate-100 bg-white px-4 py-3" aria-hidden="true"><span className="h-2 w-2 rounded-full bg-rose-300" /><span className="h-2 w-2 rounded-full bg-amber-300" /><span className="h-2 w-2 rounded-full bg-emerald-300" /><span className="ml-3 text-[10px] font-medium text-slate-400">RubicHR workspace</span></div>
                <img src={`${import.meta.env.BASE_URL}dashboard-demo.png`} alt="Example RubicHR dashboard with employee information and service navigation" className="block aspect-[1.45] w-full object-cover object-top" />
              </div>
              <figcaption className="px-2 pt-3 text-xs text-slate-500">Example dashboard screenshot. Screens and available services may vary.</figcaption>
            </figure>
          </div>
        </section>

        <section className="border-y border-slate-100 bg-white px-5 py-9 sm:px-8">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm font-semibold text-slate-500">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Made for everyday work</span>
            {["People & HR", "Payroll", "Hiring", "Performance", "Projects"].map((item) => <span key={item} className="flex items-center gap-2"><Check size={15} className="text-indigo-500" aria-hidden="true" /> {item}</span>)}
          </div>
        </section>

        <section id="modules" style={{ scrollMarginTop: "6rem" }} className="scroll-mt-24 bg-gradient-to-b from-white via-indigo-50/60 to-white px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">The RubicHR platform</p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">Everything your people need, <span className="text-indigo-600">one module at a time.</span></h2>
              <p className="mt-5 text-base leading-7 text-slate-600">Explore what each workspace can do for your team. The module previews below are illustrations; availability depends on your plan and permissions.</p>
            </div>
            <nav aria-label="Jump to a module" className="mt-10 flex flex-wrap justify-center gap-2">
              {MODULES.map((module, index) => <a key={module.name} href={`#module-${index + 1}`} className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700">{module.name}</a>)}
            </nav>
            <div className="mt-8">
              {MODULES.map((module, index) => {
                const Icon = module.icon;
                return (
                  <article id={`module-${index + 1}`} key={module.name} style={{ scrollMarginTop: "6rem" }} className="scroll-mt-24 grid items-center gap-8 border-b border-slate-100 py-14 last:border-0 lg:grid-cols-2 lg:gap-20 lg:py-20">
                    <div className={index % 2 ? "lg:order-2" : ""}>
                      <div className="flex items-center gap-3"><span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${accents[module.color]}`}><Icon size={20} aria-hidden="true" /></span><span className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">{String(index + 1).padStart(2, "0")} / {module.eyebrow}</span></div>
                      <p className="mt-6 text-sm font-bold text-slate-500">{module.name}</p>
                      <h3 className="mt-2 max-w-lg text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">{module.headline}</h3>
                      <p className="mt-4 max-w-lg text-sm leading-7 text-slate-600 sm:text-base">{module.description}</p>
                      <ul className="mt-6 space-y-3">{module.features.map((feature) => <li key={feature} className="flex items-start gap-2.5 text-sm font-medium text-slate-700"><Check size={17} className="mt-0.5 shrink-0 text-indigo-600" aria-hidden="true" />{feature}</li>)}</ul>
                      <a href="#customers" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-indigo-700 hover:text-indigo-900">Ask about {module.name} <ArrowRight size={15} aria-hidden="true" /></a>
                    </div>
                    <ModulePreview module={module} />
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="customers" style={{ scrollMarginTop: "6rem" }} className="scroll-mt-24 bg-gradient-to-br from-indigo-100 via-[#f5f7ff] to-cyan-100 px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-2 lg:gap-20">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">For customers</p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">Let’s build a better day at work.</h2>
              <p className="mt-5 text-base leading-7 text-slate-600">Looking for a closer look at RubicHR? Tell us about your team, the modules you are interested in and what you would like to improve.</p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-indigo-700">
                <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 hover:text-indigo-900"><Mail size={17} aria-hidden="true" />{CONTACT_EMAIL}</a>
                <a href={`tel:${CONTACT_PHONE}`} className="inline-flex items-center gap-2 hover:text-indigo-900"><Phone size={17} aria-hidden="true" />{CONTACT_PHONE}</a>
              </div>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {[[ClipboardList, "Explore the platform"], [Users, "Discuss your team’s needs"], [Layers3, "Find the right modules"], [MessageSquare, "Ask about getting started"]].map(([Icon, text]) => <div key={text} className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white/60 p-4 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur"><Icon size={18} className="shrink-0 text-indigo-600" aria-hidden="true" />{text}</div>)}
              </div>
            </div>
            <ContactForm kind="customer" />
          </div>
        </section>

        <section id="investors" style={{ scrollMarginTop: "6rem" }} className="scroll-mt-24 bg-slate-950 px-5 py-20 text-white sm:px-8 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-300">For investors</p>
              <h2 className="mt-4 max-w-xl text-4xl font-extrabold tracking-tight sm:text-5xl">Interested in the future of work?</h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">We welcome conversations with investors who are interested in the people and technology behind RubicHR. Share your introduction and we can connect.</p>
              <div className="mt-8 flex items-center gap-3 text-sm font-semibold text-indigo-200"><BriefcaseBusiness size={19} aria-hidden="true" /> Investor and partnership enquiries</div>
            </div>
            <ContactForm kind="investor" />
          </div>
        </section>
      </main>

      <footer id="contact" style={{ scrollMarginTop: "6rem" }} className="scroll-mt-24 border-t border-slate-800 bg-slate-950 px-5 py-12 text-white sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2"><p className="text-xl font-extrabold">Rubic<span className="text-indigo-300">HR</span></p><p className="mt-3 max-w-sm text-sm leading-6 text-slate-400">A connected workspace for people, HR and the work that brings them together.</p></div>
          <div><h2 className="text-sm font-bold">Explore</h2><ul className="mt-4 space-y-3 text-sm text-slate-400"><li><a href="#modules" className="hover:text-white">Modules</a></li><li><a href="#customers" className="hover:text-white">For customers</a></li><li><a href="#investors" className="hover:text-white">For investors</a></li><li><Link to="/careers" className="hover:text-white">Careers</Link></li></ul></div>
          <div><h2 className="text-sm font-bold">Get in touch</h2><p className="mt-4 text-sm text-slate-400"><a href="#customers" className="hover:text-white">Send a contact enquiry</a></p><p className="mt-3 text-sm text-slate-400"><a href={`mailto:${CONTACT_EMAIL}`} className="break-all hover:text-white">{CONTACT_EMAIL}</a></p><p className="mt-3 text-sm text-slate-400"><a href={`tel:${CONTACT_PHONE}`} className="hover:text-white">{CONTACT_PHONE}</a></p><Link to="/login" className="mt-4 inline-block text-sm font-semibold text-indigo-300 hover:text-white">Sign in <ArrowRight size={14} className="inline" aria-hidden="true" /></Link></div>
        </div>
        <div className="mx-auto mt-12 max-w-7xl border-t border-slate-800 pt-6 text-xs text-slate-500">© {new Date().getFullYear()} RubicHR. All rights reserved.</div>
      </footer>
    </div>
  );
}
