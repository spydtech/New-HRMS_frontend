// // src/pages/LandingPage.jsx
// /* eslint-disable react/prop-types */
// import React, { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";
// import {
//   ArrowRight, CheckCircle, Menu, X, Star,
//   Building2, Users, CreditCard, Calendar, Briefcase,
//   BarChart3, Shield, Zap, Clock, Award, Globe, Sparkles,
//   Check, Play, TrendingUp, Lock, Heart, Rocket,
//   FileText, DollarSign, UserCheck, FolderKanban, MessageSquare,
//   MapPin, Phone, Mail, MessageCircle, Code2,
//   UserPlus, Gift, Target, Layers,
// } from "lucide-react";

// // ─────────────────────────────────────────────────────────────
// // Content
// // ─────────────────────────────────────────────────────────────
// const FEATURES = [
//   {
//     icon: CreditCard,
//     title: "Payroll on autopilot",
//     desc: "Run compliant payroll in minutes. PF, ESI, TDS, PT — calculated, filed, and reconciled automatically.",
//     color: "from-blue-500 to-indigo-600",
//   },
//   {
//     icon: Clock,
//     title: "Attendance that just works",
//     desc: "Face recognition, biometric, or web check-in. Geo-fencing, shift rules, overtime — all handled.",
//     color: "from-emerald-500 to-teal-600",
//   },
//   {
//     icon: UserPlus,
//     title: "Hire & onboard faster",
//     desc: "Post jobs, screen candidates, schedule interviews, roll out offers, and onboard — from one flow.",
//     color: "from-violet-500 to-purple-600",
//   },
//   {
//     icon: Calendar,
//     title: "Leave without the chaos",
//     desc: "Custom policies, automatic balances, multi-level approvals, and calendar sync for every team.",
//     color: "from-orange-500 to-amber-600",
//   },
//   {
//     icon: BarChart3,
//     title: "People analytics",
//     desc: "Real-time dashboards for headcount, attrition, payroll cost, and productivity — all in one place.",
//     color: "from-pink-500 to-rose-600",
//   },
//   {
//     icon: Shield,
//     title: "Enterprise-grade security",
//     desc: "Role-based access, audit logs, SOC 2 aligned. Your people data stays yours — encrypted, always.",
//     color: "from-slate-600 to-slate-800",
//   },
// ];

// const MODULES = [
//   { icon: CreditCard, label: "Payroll" },
//   { icon: Clock, label: "Attendance" },
//   { icon: Calendar, label: "Leaves" },
//   { icon: UserPlus, label: "Recruitment" },
//   { icon: UserCheck, label: "Onboarding" },
//   { icon: DollarSign, label: "Compensation" },
//   { icon: FileText, label: "IT Declarations" },
//   { icon: Shield, label: "Compliance" },
//   { icon: FolderKanban, label: "Projects" },
//   { icon: MessageSquare, label: "HR Social" },
//   { icon: Target, label: "Performance" },
//   { icon: BarChart3, label: "Analytics" },
//   { icon: Users, label: "Employee Portal" },
//   { icon: Award, label: "Rewards" },
//   { icon: Layers, label: "Roles & Permissions" },
//   { icon: Gift, label: "Benefits" },
// ];

// const PLANS = [
//   {
//     name: "Starter",
//     price: "₹99",
//     per: "/user / month",
//     desc: "For small teams getting their HR house in order.",
//     features: [
//       "Up to 25 employees",
//       "Core HR & employee records",
//       "Payroll & compliance",
//       "Attendance & leaves",
//       "Employee self-service portal",
//       "Email support",
//     ],
//     cta: "Start free trial",
//     popular: false,
//   },
//   {
//     name: "Growth",
//     price: "₹149",
//     per: "/user / month",
//     desc: "For growing companies that need more power.",
//     features: [
//       "Up to 100 employees",
//       "Everything in Starter",
//       "Hiring & onboarding",
//       "Performance & OKRs",
//       "Analytics & custom reports",
//       "Priority email + chat support",
//     ],
//     cta: "Start free trial",
//     popular: true,
//   },
//   {
//     name: "Enterprise",
//     price: "Custom",
//     per: "",
//     desc: "For enterprises with complex workflows.",
//     features: [
//       "Unlimited employees",
//       "Everything in Growth",
//       "SSO, SCIM & audit logs",
//       "Custom SLA & uptime",
//       "Dedicated success manager",
//       "On-prem / private cloud",
//     ],
//     cta: "Talk to sales",
//     popular: false,
//   },
// ];

// const TESTIMONIALS = [
//   {
//     quote:
//       "We cut payroll processing time by 82%. What used to take our HR team 3 full days now happens over a coffee.",
//     name: "Priya Sharma",
//     role: "Head of People, Zolve",
//     initials: "PS",
//     color: "bg-blue-500",
//   },
//   {
//     quote:
//       "RubicHRMS is the first system our employees actually *want* to use. Self-service leave, payslips, tax declarations — all in one place.",
//     name: "Arjun Mehta",
//     role: "CHRO, Lumen Technologies",
//     initials: "AM",
//     color: "bg-emerald-500",
//   },
//   {
//     quote:
//       "The compliance alerts alone paid for the product many times over. Never worried about PF or TDS deadlines again.",
//     name: "Kavita Iyer",
//     role: "Finance Lead, Wysa",
//     initials: "KI",
//     color: "bg-violet-500",
//   },
// ];

// // ─────────────────────────────────────────────────────────────
// // Component
// // ─────────────────────────────────────────────────────────────
// export default function LandingPage() {
//   const navigate = useNavigate();
//   const isAuthenticated = useSelector((s) => s.auth.isAuthenticated);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 20);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   const handleCTA = (target = "/login") => navigate(target);

//   return (
//     <div className="min-h-screen bg-white text-slate-900 antialiased">
//       {/* ───────────── Navigation ───────────── */}
//       <header
//         className={`sticky top-0 z-50 transition-all duration-300 ${
//           scrolled
//             ? "bg-white/85 backdrop-blur-xl border-b border-slate-200 shadow-sm"
//             : "bg-transparent"
//         }`}
//       >
//         <div className="max-w-7xl mx-auto flex items-center justify-between px-6 h-16">
//           <Link to="/" className="flex items-center gap-2">
//             <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
//               <span className="text-white font-black text-sm">R</span>
//             </div>
//             <span className="text-xl font-bold tracking-tight">RubicHRMS</span>
//           </Link>

//           <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
//             <a href="#features" className="hover:text-slate-900 transition-colors">Features</a>
//             <a href="#modules" className="hover:text-slate-900 transition-colors">Modules</a>
//             <a href="#pricing" className="hover:text-slate-900 transition-colors">Pricing</a>
//             <a href="#testimonials" className="hover:text-slate-900 transition-colors">Customers</a>
//           </nav>

//           <div className="hidden md:flex items-center gap-3">
//             <button
//               onClick={() => handleCTA("/login")}
//               className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors"
//             >
//               Sign in
//             </button>
//             <button
//               onClick={() => handleCTA("/register")}
//               className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 shadow-lg shadow-blue-500/25 transition-all"
//             >
//               Get started
//               <ArrowRight size={14} />
//             </button>
//           </div>

//           <button
//             onClick={() => setMobileOpen((o) => !o)}
//             className="md:hidden w-10 h-10 rounded-lg flex items-center justify-center text-slate-700 hover:bg-slate-100"
//             aria-label="Menu"
//           >
//             {mobileOpen ? <X size={22} /> : <Menu size={22} />}
//           </button>
//         </div>

//         {mobileOpen && (
//           <div className="md:hidden border-t border-slate-200 bg-white px-6 py-4 space-y-3">
//             <a href="#features" onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-slate-700">Features</a>
//             <a href="#modules" onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-slate-700">Modules</a>
//             <a href="#pricing" onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-slate-700">Pricing</a>
//             <a href="#testimonials" onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-slate-700">Customers</a>
//             <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
//               <button
//                 onClick={() => handleCTA("/login")}
//                 className="w-full py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-700"
//               >
//                 Sign in
//               </button>
//               <button
//                 onClick={() => handleCTA("/register")}
//                 className="w-full py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600"
//               >
//                 Get started
//               </button>
//             </div>
//           </div>
//         )}
//       </header>

//       {/* ───────────── Hero ───────────── */}
//       <section className="relative overflow-hidden">
//         {/* Decorative background */}
//         <div className="absolute inset-0 -z-10">
//           <div className="absolute top-[-10%] left-[10%] w-[500px] h-[500px] bg-blue-200/40 rounded-full blur-3xl" />
//           <div className="absolute top-[20%] right-[5%] w-[400px] h-[400px] bg-violet-200/40 rounded-full blur-3xl" />
//           <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emerald-100/30 rounded-full blur-3xl" />
//         </div>

//         <div className="max-w-7xl mx-auto px-6 pt-20 pb-24 md:pt-28 md:pb-32 grid lg:grid-cols-2 gap-16 items-center">
//           <div>
//             <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold mb-6">
//               <Sparkles size={13} />
//               <span>New: AI-powered payroll insights</span>
//               <ArrowRight size={12} />
//             </div>

//             <h1 className="text-5xl md:text-6xl font-black leading-[1.05] tracking-tight">
//               One platform to{" "}
//               <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-pink-600 bg-clip-text text-transparent">
//                 run your entire
//               </span>{" "}
//               workforce.
//             </h1>

//             <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-xl">
//               RubicHRMS unifies payroll, attendance, hiring, and employee
//               engagement in one beautifully simple platform — built for
//               ambitious companies in India.
//             </p>

//             <div className="mt-9 flex flex-wrap items-center gap-3">
//               <button
//                 onClick={() => handleCTA("/register")}
//                 className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 shadow-xl shadow-blue-500/25 transition-all"
//               >
//                 Start your free trial
//                 <ArrowRight size={16} />
//               </button>
//               <button
//                 onClick={() => handleCTA("/login")}
//                 className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all"
//               >
//                 <Play size={15} />
//                 Sign in
//               </button>
//             </div>

//             <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
//               <div className="flex items-center gap-1.5"><Check size={14} className="text-emerald-500" /> 14-day free trial</div>
//               <div className="flex items-center gap-1.5"><Check size={14} className="text-emerald-500" /> No credit card</div>
//               <div className="flex items-center gap-1.5"><Check size={14} className="text-emerald-500" /> Cancel anytime</div>
//             </div>
//           </div>

//           {/* Hero visual — dashboard mockup */}
//           <div className="relative">
//             <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 via-violet-500/20 to-pink-500/20 rounded-3xl blur-2xl -z-10" />
//             <div className="relative rounded-2xl bg-white border border-slate-200 shadow-2xl shadow-slate-900/10 overflow-hidden">
//               {/* Fake window chrome */}
//               <div className="flex items-center gap-1.5 px-4 py-3 border-b border-slate-100 bg-slate-50">
//                 <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
//                 <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
//                 <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
//                 <div className="ml-3 flex-1 h-5 bg-white rounded-md border border-slate-200" />
//               </div>
//               {/* Dashboard mock */}
//               <div className="p-5 space-y-4">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <div className="text-xs text-slate-500">Good morning,</div>
//                     <div className="text-base font-bold">Priya Sharma</div>
//                   </div>
//                   <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center text-white text-xs font-bold">PS</div>
//                 </div>
//                 <div className="grid grid-cols-3 gap-2">
//                   {[
//                     { label: "Employees", value: "247", trend: "+12", color: "text-blue-600 bg-blue-50" },
//                     { label: "Payroll", value: "₹42L", trend: "Done", color: "text-emerald-600 bg-emerald-50" },
//                     { label: "Attendance", value: "96%", trend: "+2%", color: "text-violet-600 bg-violet-50" },
//                   ].map((s) => (
//                     <div key={s.label} className={`${s.color} rounded-lg p-3`}>
//                       <div className="text-[10px] font-semibold uppercase tracking-wide opacity-70">{s.label}</div>
//                       <div className="text-base font-black mt-0.5">{s.value}</div>
//                       <div className="text-[9px] opacity-70 mt-0.5">{s.trend}</div>
//                     </div>
//                   ))}
//                 </div>
//                 <div className="rounded-lg border border-slate-100 p-3">
//                   <div className="flex items-center justify-between mb-2">
//                     <div className="text-[11px] font-semibold text-slate-700">Payroll trend</div>
//                     <div className="text-[9px] text-emerald-600 font-semibold flex items-center gap-0.5"><TrendingUp size={9} /> +8.4%</div>
//                   </div>
//                   <div className="flex items-end gap-1 h-12">
//                     {[40, 55, 45, 70, 60, 85, 75, 90, 80, 95, 88, 100].map((h, i) => (
//                       <div
//                         key={i}
//                         className="flex-1 rounded-t bg-gradient-to-t from-blue-500 to-violet-500"
//                         style={{ height: `${h}%` }}
//                       />
//                     ))}
//                   </div>
//                 </div>
//                 <div className="flex items-center gap-2 text-[10px] text-slate-500">
//                   <CheckCircle size={11} className="text-emerald-500" />
//                   All PF & TDS filings up to date
//                 </div>
//               </div>
//             </div>

//             {/* Floating badges */}
//             <div className="absolute -top-3 -right-3 bg-white rounded-xl shadow-xl border border-slate-100 px-3 py-2 flex items-center gap-2">
//               <div className="w-7 h-7 rounded-lg bg-emerald-100 flex items-center justify-center">
//                 <Check size={14} className="text-emerald-600" />
//               </div>
//               <div>
//                 <div className="text-[10px] text-slate-500">Payroll run</div>
//                 <div className="text-xs font-bold">Complete</div>
//               </div>
//             </div>
//             <div className="absolute -bottom-3 -left-3 bg-white rounded-xl shadow-xl border border-slate-100 px-3 py-2 flex items-center gap-2">
//               <div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center">
//                 <Users size={14} className="text-blue-600" />
//               </div>
//               <div>
//                 <div className="text-[10px] text-slate-500">New hires</div>
//                 <div className="text-xs font-bold">+8 this week</div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Trust strip */}
//         <div className="border-t border-slate-100 bg-slate-50/50 py-6">
//           <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-xs font-medium text-slate-500">
//             <span className="text-slate-400 uppercase tracking-widest text-[10px] font-bold">Trusted by teams at</span>
//             {["Zolve", "Lumen", "Wysa", "Razorpay", "Freshworks", "Zoho"].map((n) => (
//               <span key={n} className="text-slate-700 font-semibold text-sm">{n}</span>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ───────────── Features ───────────── */}
//       <section id="features" className="py-24 bg-white">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="text-center max-w-2xl mx-auto mb-16">
//             <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">Features</span>
//             <h2 className="mt-3 text-4xl md:text-5xl font-black tracking-tight">
//               Everything your HR team needs.<br />
//               <span className="text-slate-400">Nothing they don't.</span>
//             </h2>
//             <p className="mt-4 text-lg text-slate-600">
//               Replace 8 separate tools with one that your team will actually love using.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {FEATURES.map(({ icon: Icon, title, desc, color }) => (
//               <div
//                 key={title}
//                 className="group relative p-6 rounded-2xl border border-slate-200 hover:border-slate-300 hover:shadow-xl hover:-translate-y-0.5 transition-all bg-white"
//               >
//                 <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg`}>
//                   <Icon size={22} className="text-white" />
//                 </div>
//                 <h3 className="mt-4 text-lg font-bold text-slate-900">{title}</h3>
//                 <p className="mt-2 text-sm text-slate-600 leading-relaxed">{desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ───────────── Modules ───────────── */}
//       <section id="modules" className="py-24 bg-slate-50 border-y border-slate-100">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="text-center max-w-2xl mx-auto mb-14">
//             <span className="text-xs font-bold text-violet-600 uppercase tracking-widest">Modules</span>
//             <h2 className="mt-3 text-4xl md:text-5xl font-black tracking-tight">
//               16 modules. One platform.
//             </h2>
//             <p className="mt-4 text-lg text-slate-600">
//               Mix and match. Everything works together out of the box — no integrations to maintain.
//             </p>
//           </div>

//           <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
//             {MODULES.map(({ icon: Icon, label }) => (
//               <div
//                 key={label}
//                 className="flex items-center gap-3 p-4 rounded-xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all"
//               >
//                 <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0">
//                   <Icon size={16} className="text-slate-700" />
//                 </div>
//                 <span className="text-sm font-semibold text-slate-800">{label}</span>
//               </div>
//             ))}
//           </div>

//           <div className="mt-12 grid md:grid-cols-3 gap-6">
//             {[
//               { icon: Zap, title: "Set up in minutes", desc: "Import employees, configure policies, and go live — no consultants needed." },
//               { icon: Lock, title: "SOC 2 aligned security", desc: "Role-based access, audit logs, encryption at rest and in transit." },
//               { icon: Globe, title: "Built for India", desc: "PF, ESI, TDS, PT, gratuity — every statutory nuance handled out of the box." },
//             ].map(({ icon: Icon, title, desc }) => (
//               <div key={title} className="p-6 rounded-2xl bg-white border border-slate-200">
//                 <Icon size={22} className="text-blue-600" />
//                 <h4 className="mt-3 font-bold text-slate-900">{title}</h4>
//                 <p className="mt-1.5 text-sm text-slate-600">{desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ───────────── Pricing ───────────── */}
//       <section id="pricing" className="py-24 bg-white">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="text-center max-w-2xl mx-auto mb-16">
//             <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Pricing</span>
//             <h2 className="mt-3 text-4xl md:text-5xl font-black tracking-tight">
//               Simple, transparent pricing.
//             </h2>
//             <p className="mt-4 text-lg text-slate-600">
//               Per-user pricing. No hidden fees. Cancel anytime. 14-day free trial on every plan.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
//             {PLANS.map((plan) => (
//               <div
//                 key={plan.name}
//                 className={`relative rounded-2xl p-7 border ${
//                   plan.popular
//                     ? "border-transparent bg-gradient-to-b from-blue-600 to-violet-600 text-white shadow-2xl shadow-blue-500/25 scale-[1.02]"
//                     : "border-slate-200 bg-white"
//                 }`}
//               >
//                 {plan.popular && (
//                   <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white text-blue-700 text-xs font-bold shadow">
//                     Most popular
//                   </div>
//                 )}
//                 <h3 className={`text-lg font-bold ${plan.popular ? "text-white" : "text-slate-900"}`}>
//                   {plan.name}
//                 </h3>
//                 <p className={`mt-1 text-sm ${plan.popular ? "text-white/80" : "text-slate-500"}`}>
//                   {plan.desc}
//                 </p>

//                 <div className="mt-5 flex items-baseline gap-1">
//                   <span className={`text-4xl font-black ${plan.popular ? "text-white" : "text-slate-900"}`}>
//                     {plan.price}
//                   </span>
//                   {plan.per && (
//                     <span className={`text-sm ${plan.popular ? "text-white/70" : "text-slate-500"}`}>
//                       {plan.per}
//                     </span>
//                   )}
//                 </div>

//                 <button
//                   onClick={() => handleCTA(plan.name === "Enterprise" ? "/login" : "/register")}
//                   className={`mt-6 w-full py-2.5 rounded-xl text-sm font-semibold transition-all ${
//                     plan.popular
//                       ? "bg-white text-blue-700 hover:bg-blue-50"
//                       : "bg-slate-900 text-white hover:bg-slate-800"
//                   }`}
//                 >
//                   {plan.cta}
//                 </button>

//                 <ul className="mt-6 space-y-2.5">
//                   {plan.features.map((f) => (
//                     <li key={f} className="flex items-start gap-2 text-sm">
//                       <CheckCircle
//                         size={16}
//                         className={`flex-shrink-0 mt-0.5 ${
//                           plan.popular ? "text-white/90" : "text-emerald-500"
//                         }`}
//                       />
//                       <span className={plan.popular ? "text-white/90" : "text-slate-600"}>{f}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             ))}
//           </div>

//           <p className="mt-10 text-center text-xs text-slate-500">
//             All plans include the 14-day free trial · No credit card required · Cancel anytime
//           </p>
//         </div>
//       </section>

//       {/* ───────────── Testimonials ───────────── */}
//       <section id="testimonials" className="py-24 bg-slate-50 border-y border-slate-100">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="text-center max-w-2xl mx-auto mb-16">
//             <span className="text-xs font-bold text-pink-600 uppercase tracking-widest">Customers</span>
//             <h2 className="mt-3 text-4xl md:text-5xl font-black tracking-tight">
//               Loved by HR teams across India.
//             </h2>
//             <div className="mt-4 flex items-center justify-center gap-1">
//               {[1, 2, 3, 4, 5].map((i) => (
//                 <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
//               ))}
//               <span className="ml-2 text-sm text-slate-600 font-medium">4.9 / 5 from 500+ reviews</span>
//             </div>
//           </div>

//           <div className="grid md:grid-cols-3 gap-6">
//             {TESTIMONIALS.map((t) => (
//               <div
//                 key={t.name}
//                 className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-lg transition-shadow"
//               >
//                 <div className="flex gap-0.5 mb-3">
//                   {[1, 2, 3, 4, 5].map((i) => (
//                     <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
//                   ))}
//                 </div>
//                 <p className="text-sm text-slate-700 leading-relaxed">"{t.quote}"</p>
//                 <div className="mt-5 flex items-center gap-3">
//                   <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white text-xs font-bold`}>
//                     {t.initials}
//                   </div>
//                   <div>
//                     <div className="text-sm font-bold text-slate-900">{t.name}</div>
//                     <div className="text-xs text-slate-500">{t.role}</div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ───────────── CTA ───────────── */}
//       <section className="py-24 bg-white">
//         <div className="max-w-5xl mx-auto px-6">
//           <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-violet-600 to-pink-600 p-12 md:p-16 text-center text-white">
//             <div className="absolute inset-0 opacity-20">
//               <div className="absolute top-0 left-10 w-40 h-40 rounded-full bg-white blur-3xl" />
//               <div className="absolute bottom-0 right-10 w-52 h-52 rounded-full bg-white blur-3xl" />
//             </div>

//             <div className="relative">
//               <Rocket size={40} className="mx-auto mb-6 opacity-90" />
//               <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
//                 Ready to transform your HR?
//               </h2>
//               <p className="mt-4 text-lg text-white/85 max-w-2xl mx-auto">
//                 Join 500+ companies that run their entire workforce on RubicHRMS.
//                 Start your 14-day free trial today — no credit card required.
//               </p>
//               <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
//                 <button
//                   onClick={() => handleCTA("/register")}
//                   className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-blue-700 bg-white hover:bg-blue-50 shadow-xl transition-all"
//                 >
//                   Start your free trial
//                   <ArrowRight size={16} />
//                 </button>
//                 <button
//                   onClick={() => handleCTA("/login")}
//                   className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-white border border-white/30 hover:bg-white/10 transition-all"
//                 >
//                   Sign in
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ───────────── Footer ───────────── */}
//       <footer className="bg-slate-900 text-slate-400">
//         <div className="max-w-7xl mx-auto px-6 py-16">
//           <div className="grid md:grid-cols-4 gap-10">
//             <div>
//               <Link to="/" className="flex items-center gap-2 mb-4">
//                 <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
//                   <span className="text-white font-black text-sm">R</span>
//                 </div>
//                 <span className="text-lg font-bold text-white">RubicHRMS</span>
//               </Link>
//               <p className="text-sm leading-relaxed">
//                 One platform to run your entire workforce. Built for growing companies in India.
//               </p>
//               <div className="mt-5 flex items-center gap-3">
//                 <a
//                   href="#"
//                   aria-label="LinkedIn"
//                   className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors"
//                 >
//                   <Briefcase size={14} />
//                 </a>
//                 <a
//                   href="#"
//                   aria-label="Twitter / X"
//                   className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors"
//                 >
//                   <MessageCircle size={14} />
//                 </a>
//                 <a
//                   href="#"
//                   aria-label="GitHub"
//                   className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors"
//                 >
//                   <Code2 size={14} />
//                 </a>
//               </div>
//             </div>

//             <div>
//               <h4 className="text-sm font-bold text-white mb-4">Product</h4>
//               <ul className="space-y-2 text-sm">
//                 <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
//                 <li><a href="#modules" className="hover:text-white transition-colors">Modules</a></li>
//                 <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
//                 <li><a href="#" className="hover:text-white transition-colors">Changelog</a></li>
//               </ul>
//             </div>

//             <div>
//               <h4 className="text-sm font-bold text-white mb-4">Company</h4>
//               <ul className="space-y-2 text-sm">
//                 <li><a href="#" className="hover:text-white transition-colors">About</a></li>
//                 <li><a href="/careers" className="hover:text-white transition-colors">Careers</a></li>
//                 <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
//                 <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
//               </ul>
//             </div>

//             <div>
//               <h4 className="text-sm font-bold text-white mb-4">Get in touch</h4>
//               <ul className="space-y-2.5 text-sm">
//                 <li className="flex items-center gap-2"><Mail size={13} /> hello@rubichrms.com</li>
//                 <li className="flex items-center gap-2"><Phone size={13} /> +91 98765 43210</li>
//                 <li className="flex items-start gap-2"><MapPin size={13} className="mt-0.5" /> Bengaluru, India</li>
//               </ul>
//               <Link
//                 to="/super_admin/login"
//                 className="inline-block mt-4 text-xs text-slate-500 hover:text-slate-300"
//               >
//                 Super Admin Portal →
//               </Link>
//             </div>
//           </div>

//           <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
//             <div>© {new Date().getFullYear()} RubicHRMS. All rights reserved.</div>
//             <div className="flex items-center gap-4">
//               <a href="#" className="hover:text-white transition-colors">Privacy</a>
//               <a href="#" className="hover:text-white transition-colors">Terms</a>
//               <a href="#" className="hover:text-white transition-colors">Security</a>
//             </div>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }




// src/pages/LandingPage.jsx
/* eslint-disable react/prop-types */
import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  ArrowRight, Check, CheckCircle, Sparkles, Star, Menu, X,
  Zap, Shield, Lock, Globe, Users,
  CreditCard, Clock, UserPlus, Calendar, BarChart3,
  FileText, DollarSign, UserCheck, FolderKanban, MessageSquare,
  Target, Award, Layers, Rocket, TrendingUp,
  MapPin, Phone, Mail, MessageCircle, Code2, Briefcase,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────
// Hooks
// ─────────────────────────────────────────────────────────────
function useTypewriter(words, typeSpeed = 85, deleteSpeed = 40, pauseMs = 1800) {
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [idx, setIdx] = useState(0);
  const [speed, setSpeed] = useState(typeSpeed);

  useEffect(() => {
    const word = words[idx % words.length];
    let timer;

    if (!deleting && text === word) {
      timer = setTimeout(() => setDeleting(true), pauseMs);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIdx((i) => i + 1);
      setSpeed(typeSpeed);
    } else {
      timer = setTimeout(() => {
        setText(
          deleting ? word.substring(0, text.length - 1) : word.substring(0, text.length + 1)
        );
        setSpeed(deleting ? deleteSpeed : typeSpeed);
      }, speed);
    }
    return () => clearTimeout(timer);
  }, [text, deleting, idx, words, speed, typeSpeed, deleteSpeed, pauseMs]);

  return text;
}

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(32px)",
        transition: `opacity .8s cubic-bezier(.2,.8,.2,1) ${delay}ms, transform .8s cubic-bezier(.2,.8,.2,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Content
// ─────────────────────────────────────────────────────────────
const TYPE_WORDS = ["workforce.", "payroll.", "attendance.", "hiring.", "everything."];

const BENTO = [
  {
    icon: CreditCard,
    title: "Payroll that runs itself",
    desc: "PF, ESI, TDS, PT — calculated, filed and reconciled. Statutory compliance on autopilot.",
    span: "md:col-span-4",
    accent: "from-cyan-400 to-blue-500",
    visual: "chart",
  },
  {
    icon: Clock,
    title: "Attendance, solved",
    desc: "Face, biometric, geo-fenced, or web check-in.",
    span: "md:col-span-2",
    accent: "from-emerald-400 to-teal-500",
    visual: "clock",
  },
  {
    icon: UserPlus,
    title: "Hire & onboard",
    desc: "Post jobs, screen, interview, offer — one flow.",
    span: "md:col-span-2",
    accent: "from-violet-400 to-purple-500",
    visual: "people",
  },
  {
    icon: BarChart3,
    title: "People analytics at a glance",
    desc: "Headcount, attrition, payroll cost, and productivity — real-time dashboards across every team.",
    span: "md:col-span-4",
    accent: "from-pink-400 to-rose-500",
    visual: "bars",
  },
  {
    icon: Shield,
    title: "Bank-grade security",
    desc: "Role-based access, audit logs, encryption at rest & transit. SOC 2 aligned.",
    span: "md:col-span-3",
    accent: "from-slate-300 to-slate-400",
    visual: "shield",
  },
  {
    icon: Calendar,
    title: "Leaves on autopilot",
    desc: "Custom policies, auto balances, multi-level approvals, calendar sync.",
    span: "md:col-span-3",
    accent: "from-amber-400 to-orange-500",
    visual: "calendar",
  },
];

const MODULES = [
  { icon: Users, label: "Core HR", description: "Manage employee records, departments and your organisation in one workspace.", items: ["Employee directory", "Departments", "Organisation"] },
  { icon: UserCheck, label: "Employee self-service", description: "Give employees access to their profile, ID card, company information and workplace policies.", items: ["My profile", "My ID card", "Company information"] },
  { icon: UserPlus, label: "Hiring & onboarding", description: "Organise job openings and applications, and manage employee onboarding.", items: ["Job openings", "Applications", "Onboarding"] },
  { icon: Clock, label: "Attendance", description: "Review employee attendance and location information from the attendance workspace.", items: ["Attendance", "Attendance reports", "Employee locations"] },
  { icon: Calendar, label: "Leave & holidays", description: "Employees can request leave while HR manages requests, balances and holidays.", items: ["Apply for leave", "Leave requests", "Holidays"] },
  { icon: CreditCard, label: "Payroll", description: "Run payroll, review summaries and manage payslips, settings and settlements.", items: ["Run payroll", "Payroll summary", "Payslips"] },
  { icon: Shield, label: "PF & statutory", description: "Manage employee PF and UAN details alongside payroll contributions and tax declarations.", items: ["PF & UAN", "Contributions", "IT declarations"] },
  { icon: DollarSign, label: "Compensation", description: "Review compensation information, salary structures and employee bank details.", items: ["Compensation", "Salary structure", "Bank accounts"] },
  { icon: Target, label: "Performance", description: "Use the performance workspace to review employee performance.", items: ["Performance reviews", "Employee performance", "Review workspace"] },
  { icon: FolderKanban, label: "Projects", description: "Keep projects, clients, teams and project tickets together.", items: ["Project dashboard", "Projects & teams", "Project tickets"] },
  { icon: MessageSquare, label: "Communication", description: "Connect through chat, posts and HR social; companies can choose whether to show the external Inbox link.", items: ["Chat", "Posts & HR social", "Optional Inbox"] },
  { icon: Award, label: "Recognition & events", description: "Share appreciation and keep employees informed about company events and holidays.", items: ["Appreciation", "Events", "Holidays"] },
  { icon: BarChart3, label: "Reports & accounts", description: "Access invoice and expense reports alongside account payments and invoices.", items: ["Invoice reports", "Expense reports", "Accounts"] },
  { icon: Layers, label: "Administration", description: "Manage company settings, users, roles, subscriptions and automation settings.", items: ["Company settings", "Users & roles", "Subscription"] },
  { icon: FileText, label: "Support & assets", description: "Give authorised administrators a place to manage support, tickets and assets.", items: ["Support", "Ticket management", "Assets"] },
];

const PLANS = [
  {
    name: "Starter",
    price: "₹99",
    per: "/user/mo",
    desc: "For small teams getting their HR house in order.",
    features: ["Up to 25 employees", "Core HR & records", "Payroll & compliance", "Attendance & leaves", "Email support"],
    cta: "Sign in",
    popular: false,
  },
  {
    name: "Growth",
    price: "₹149",
    per: "/user/mo",
    desc: "For companies ready to scale fast.",
    features: ["Up to 100 employees", "Everything in Starter", "Hiring & onboarding", "Analytics & custom reports", "Priority support"],
    cta: "Sign in",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    per: "",
    desc: "For enterprises with complex workflows.",
    features: ["Unlimited employees", "Everything in Growth", "SSO, SCIM & audit logs", "Custom SLA & uptime", "Dedicated manager"],
    cta: "Talk to sales",
    popular: false,
  },
];

const TESTIMONIALS = [
  {
    quote: "We cut payroll processing time by 82%. What used to take 3 full days now happens over a coffee.",
    name: "Priya Sharma",
    role: "Head of People, Zolve",
    initials: "PS",
    accent: "from-cyan-400 to-blue-500",
  },
  {
    quote: "The first HR system our employees actually *want* to use. Self-service done right.",
    name: "Arjun Mehta",
    role: "CHRO, Lumen",
    initials: "AM",
    accent: "from-violet-400 to-fuchsia-500",
  },
  {
    quote: "The compliance alerts alone paid for the product many times over. Never worried about PF again.",
    name: "Kavita Iyer",
    role: "Finance Lead, Wysa",
    initials: "KI",
    accent: "from-pink-400 to-rose-500",
  },
];

// ─────────────────────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────────────────────
export default function LandingPage() {
  const navigate = useNavigate();
  const isAuthenticated = useSelector((s) => s.auth.isAuthenticated);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedModule, setSelectedModule] = useState(0);
  const typedText = useTypewriter(TYPE_WORDS);
  const activeModule = MODULES[selectedModule];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (path = "/login") => navigate(path);

  return (
    <div className="landing-page relative min-h-screen bg-[#0a0824] text-white antialiased overflow-x-hidden">
      {/* ───────────── CSS Animations ───────────── */}
      <style>{`
        @keyframes orb-1 {
          0%,100% { transform: translate(0,0) scale(1); }
          33%     { transform: translate(120px,-80px) scale(1.15); }
          66%     { transform: translate(-60px,60px) scale(0.9); }
        }
        @keyframes orb-2 {
          0%,100% { transform: translate(0,0) scale(1); }
          50%     { transform: translate(-140px,100px) scale(1.2); }
        }
        @keyframes orb-3 {
          0%,100% { transform: translate(0,0) scale(1); }
          50%     { transform: translate(100px,-120px) scale(1.1); }
        }
        @keyframes float-slow { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-18px)} }
        @keyframes float-med  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes float-fast { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)}  }
        @keyframes gradient-shift {
          0%,100% { background-position: 0% 50%; }
          50%     { background-position: 100% 50%; }
        }
        @keyframes shimmer-border {
          0%   { background-position: -200% 0; }
          100% { background-position:  200% 0; }
        }
        @keyframes blink { 50% { opacity: 0; } }
        @keyframes marquee-left  { 0%{transform:translateX(0)}   100%{transform:translateX(-50%)} }
        @keyframes marquee-right { 0%{transform:translateX(-50%)} 100%{transform:translateX(0)}    }
        @keyframes pulse-glow {
          0%,100% { opacity: .35; transform: scale(1); }
          50%     { opacity: .65; transform: scale(1.08); }
        }

        .glass {
          background: rgba(255,255,255,0.16);
          backdrop-filter: blur(22px) saturate(160%);
          -webkit-backdrop-filter: blur(22px) saturate(160%);
          border: 1px solid rgba(255,255,255,0.20);
          box-shadow:
            0 8px 32px rgba(0,0,0,0.28),
            inset 0 1px 0 rgba(255,255,255,0.18);
        }
        .glass-strong {
          background: rgba(255,255,255,0.24);
          backdrop-filter: blur(28px) saturate(180%);
          -webkit-backdrop-filter: blur(28px) saturate(180%);
          border: 1px solid rgba(255,255,255,0.30);
          box-shadow:
            0 20px 60px rgba(0,0,0,0.38),
            inset 0 1px 0 rgba(255,255,255,0.26);
        }
        .glass-nav {
          background: rgba(10,8,36,0.55);
          backdrop-filter: blur(24px) saturate(180%);
          -webkit-backdrop-filter: blur(24px) saturate(180%);
          border: 1px solid rgba(255,255,255,0.20);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.14);
        }
        .animate-orb-1,
        .animate-orb-2,
        .animate-orb-3 {
          will-change: transform;
        }
        @supports not (backdrop-filter: blur(1px)) {
          .glass { background: rgba(255,255,255,0.22); }
          .glass-strong { background: rgba(255,255,255,0.34); }
          .glass-nav { background: rgba(10,8,36,0.88); }
        }
        @media (max-width: 640px) {
          .glass { background: rgba(255,255,255,0.20); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
          .glass-strong { background: rgba(255,255,255,0.30); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); }
          .glass-nav { background: rgba(10,8,36,0.78); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-orb-1, .animate-orb-2, .animate-orb-3,
          .animate-float-slow, .animate-float-med, .animate-float-fast,
          .animate-marquee-left, .animate-marquee-right, .cursor-blink,
          .gradient-text, .animated-border {
            animation: none !important;
          }
        }

        .gradient-text {
          background: linear-gradient(120deg,#67e8f9 0%,#a78bfa 45%,#f472b6 100%);
          background-size: 200% 200%;
          -webkit-background-clip: text; background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: gradient-shift 6s ease infinite;
        }
        .animated-border {
          background: linear-gradient(90deg,#22d3ee,#a78bfa,#f472b6,#22d3ee);
          background-size: 300% 100%;
          animation: shimmer-border 5s linear infinite;
        }

        .animate-orb-1   { animation: orb-1 22s ease-in-out infinite; }
        .animate-orb-2   { animation: orb-2 26s ease-in-out infinite; }
        .animate-orb-3   { animation: orb-3 30s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 6s ease-in-out infinite; }
        .animate-float-med  { animation: float-med  5s ease-in-out infinite; }
        .animate-float-fast { animation: float-fast 4s ease-in-out infinite; }
        .animate-marquee-left  { animation: marquee-left  40s linear infinite; }
        .animate-marquee-right { animation: marquee-right 40s linear infinite; }
        .cursor-blink { animation: blink 1.05s step-end infinite; }

        .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>

      {/* ───────────── Animated Mesh Background ───────────── */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 left-[15%] w-[600px] h-[600px] rounded-full bg-cyan-500/25 blur-[130px] animate-orb-1" />
        <div className="absolute top-[30%] right-[10%] w-[500px] h-[500px] rounded-full bg-violet-600/30 blur-[130px] animate-orb-2" />
        <div className="absolute -bottom-40 left-[35%] w-[700px] h-[700px] rounded-full bg-pink-500/20 blur-[140px] animate-orb-3" />
        <div className="absolute top-[55%] left-[-10%] w-[450px] h-[450px] rounded-full bg-blue-600/25 blur-[120px] animate-orb-2" style={{ animationDelay: "-10s" }} />
        {/* subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(91,104,121,0.12) 1px, transparent 1px),linear-gradient(90deg, rgba(91,104,121,0.12) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(circle at center, black 40%, transparent 80%)",
            WebkitMaskImage: "radial-gradient(circle at center, black 40%, transparent 80%)",
          }}
        />
      </div>

      {/* ───────────── Navbar (floating glass pill) ───────────── */}
      <header className="fixed top-4 left-0 right-0 z-50 px-4">
        <div
          className={`max-w-6xl mx-auto rounded-2xl glass-nav transition-all duration-300 ${
            scrolled ? "shadow-2xl" : ""
          }`}
        >
          <div className="flex items-center justify-between px-4 md:px-6 h-14">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 via-violet-500 to-pink-500 flex items-center justify-center shadow-lg shadow-violet-500/30">
                <span className="text-white font-black text-xs">R</span>
              </div>
              <span className="text-base font-bold tracking-tight text-white">
                RubicHRMS
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
              {[
                ["Features", "#features"],
                ["Modules", "#modules"],
                ["Pricing", "#pricing"],
                ["Customers", "#testimonials"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="px-3.5 py-2 rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition-all"
                >
                  {label}
                </a>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-2">
              <button
                onClick={() => go("/login")}
                className="px-3.5 py-1.5 text-sm font-medium text-white/80 hover:text-white transition-colors"
              >
                Sign in
              </button>
              <button
                onClick={() => go("/login")}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-violet-500 to-pink-500 hover:opacity-90 shadow-lg shadow-violet-500/30 transition-all"
              >
                Get started
                <ArrowRight size={13} />
              </button>
            </div>

            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center text-white/80 hover:bg-white/10"
              aria-label="Menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {mobileOpen && (
            <div className="md:hidden border-t border-white/10 px-4 py-3 space-y-1">
              {[
                ["Features", "#features"],
                ["Modules", "#modules"],
                ["Pricing", "#pricing"],
                ["Customers", "#testimonials"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm text-white/80 hover:bg-white/5"
                >
                  {label}
                </a>
              ))}
              <div className="pt-2 border-t border-white/10 flex gap-2">
                <button
                  onClick={() => go("/login")}
                  className="flex-1 py-2 rounded-lg text-sm text-white border border-white/15 hover:bg-white/5"
                >
                  Sign in
                </button>
                <button
                  onClick={() => go("/login")}
                  className="flex-1 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-violet-500 to-pink-500"
                >
                  Get started
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* ───────────── HERO ───────────── */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <Reveal delay={0}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass text-xs font-medium text-white/80 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              <Sparkles size={12} className="text-cyan-400" />
              <span>New: AI-powered payroll insights</span>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.02]">
              The operating system
              <br />
              for your entire{" "}
              <span className="gradient-text inline-block min-w-[240px] text-left">
                {typedText}
                <span className="cursor-blink text-cyan-400 font-thin ml-0.5">|</span>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-7 text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
              RubicHRMS unifies payroll, attendance, hiring, and employee
              engagement — one beautifully simple platform, built for ambitious
              Indian companies.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => go("/login")}
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-violet-500 to-pink-500 hover:opacity-95 shadow-2xl shadow-violet-500/40 transition-all hover:-translate-y-0.5"
              >
                Sign in to your account
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => go("/login")}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white glass hover:bg-white/10 transition-all hover:-translate-y-0.5"
              >
                Sign in
              </button>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/50 font-medium">
              <div className="flex items-center gap-1.5"><Check size={13} className="text-cyan-400" /> 14-day free trial</div>
              <div className="flex items-center gap-1.5"><Check size={13} className="text-cyan-400" /> No credit card</div>
              <div className="flex items-center gap-1.5"><Check size={13} className="text-cyan-400" /> Cancel anytime</div>
            </div>
          </Reveal>
        </div>

        {/* 3D-tilted glass dashboard */}
        <Reveal delay={500}>
          <div
            className="relative max-w-5xl mx-auto mt-20"
            style={{ perspective: "1600px" }}
          >
            {/* glow behind */}
            <div className="absolute inset-x-10 -top-8 h-40 rounded-full bg-violet-500/40 blur-[100px] animate-pulse-glow pointer-events-none" />

            <div
              className="relative glass-strong rounded-3xl overflow-hidden"
              style={{
                transform: "rotateX(7deg)",
                transformStyle: "preserve-3d",
              }}
            >
              {/* fake browser bar */}
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/10 bg-white/[0.03]">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
                <div className="ml-3 flex-1 h-6 rounded-md bg-white/[0.04] border border-white/10" />
              </div>

              {/* dashboard body */}
              <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* left sidebar mock */}
                <div className="hidden md:flex flex-col gap-2">
                  {["Dashboard", "Employees", "Payroll", "Attendance", "Reports"].map((item, i) => (
                    <div
                      key={item}
                      className={`px-3 py-2 rounded-lg text-xs font-medium ${
                        i === 0
                          ? "bg-gradient-to-r from-cyan-500/20 to-violet-500/20 text-white border border-white/10"
                          : "text-white/50"
                      }`}
                    >
                      {item}
                    </div>
                  ))}
                </div>

                {/* main content */}
                <div className="md:col-span-2 space-y-3">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <div className="text-[10px] text-white/40 uppercase tracking-wider">Good morning</div>
                      <div className="text-base font-bold text-white">Priya Sharma</div>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center text-white text-xs font-bold">PS</div>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { label: "Employees", value: "247", color: "text-cyan-400" },
                      { label: "Payroll", value: "₹42L", color: "text-emerald-400" },
                      { label: "Attendance", value: "96%", color: "text-violet-400" },
                    ].map((s) => (
                      <div key={s.label} className="glass rounded-xl p-3">
                        <div className="text-[9px] text-white/40 uppercase tracking-wider">{s.label}</div>
                        <div className={`text-lg font-black mt-1 ${s.color}`}>{s.value}</div>
                      </div>
                    ))}
                  </div>

                  <div className="glass rounded-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-xs font-semibold text-white/80">Payroll trend</div>
                      <div className="text-[10px] text-emerald-400 flex items-center gap-1">
                        <TrendingUp size={10} /> +8.4%
                      </div>
                    </div>
                    <div className="flex items-end gap-1 h-16">
                      {[40, 55, 45, 70, 60, 85, 75, 90, 80, 95, 88, 100].map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t bg-gradient-to-t from-cyan-500/60 via-violet-500/60 to-pink-500/60"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-white/60">
                    <CheckCircle size={12} className="text-emerald-400" />
                    All PF & TDS filings up to date
                  </div>
                </div>
              </div>
            </div>

            {/* Floating glass cards */}
            <div className="hidden md:block absolute -top-6 -left-6 glass rounded-xl p-3 animate-float-slow">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                  <Check size={14} className="text-emerald-400" />
                </div>
                <div>
                  <div className="text-[10px] text-white/50">Payroll run</div>
                  <div className="text-xs font-bold text-white">Complete</div>
                </div>
              </div>
            </div>

            <div className="hidden md:block absolute -bottom-4 -right-4 glass rounded-xl p-3 animate-float-med">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                  <Users size={14} className="text-cyan-400" />
                </div>
                <div>
                  <div className="text-[10px] text-white/50">New hires</div>
                  <div className="text-xs font-bold text-white">+8 this week</div>
                </div>
              </div>
            </div>

            <div className="hidden lg:block absolute top-1/3 -right-10 glass rounded-xl p-3 animate-float-fast">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-violet-500/20 flex items-center justify-center">
                  <TrendingUp size={14} className="text-violet-400" />
                </div>
                <div>
                  <div className="text-[10px] text-white/50">Productivity</div>
                  <div className="text-xs font-bold text-white">+12%</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ───────────── Trust strip ───────────── */}
      <section className="py-8 border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm">
          <span className="text-white/30 uppercase tracking-[0.2em] text-[10px] font-bold">
            Trusted by teams at
          </span>
          {["Zolve", "Lumen", "Wysa", "Razorpay", "Freshworks", "Zoho"].map((n) => (
            <span key={n} className="text-white/50 font-semibold hover:text-white transition-colors">
              {n}
            </span>
          ))}
        </div>
      </section>

      {/* ───────────── Features (Bento grid) ───────────── */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Features</span>
              <h2 className="mt-3 text-4xl md:text-5xl font-black tracking-tight leading-[1.1]">
                Everything your HR team needs.
                <br />
                <span className="text-white/30">Nothing they don't.</span>
              </h2>
              <p className="mt-4 text-white/60">
                Replace 8 separate tools with one that your team will love using.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-6 gap-4">
            {BENTO.map(({ icon: Icon, title, desc, span, accent, visual }, i) => (
              <Reveal key={title} delay={i * 80} className={span}>
                <div className="group relative h-full glass rounded-2xl p-6 hover:border-white/20 transition-all hover:-translate-y-1 duration-300 overflow-hidden">
                  {/* accent glow on hover */}
                  <div className={`absolute -top-16 -right-16 w-40 h-40 rounded-full bg-gradient-to-br ${accent} opacity-0 group-hover:opacity-20 blur-3xl transition-opacity duration-500`} />

                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${accent} flex items-center justify-center mb-4 shadow-lg`}>
                    <Icon size={20} className="text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{title}</h3>
                  <p className="mt-2 text-sm text-white/55 leading-relaxed">{desc}</p>

                  {/* Visual accents */}
                  {visual === "chart" && (
                    <div className="mt-5 flex items-end gap-1 h-14">
                      {[40, 65, 50, 80, 70, 90, 75, 100].map((h, i) => (
                        <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-cyan-500/40 to-blue-500/40" style={{ height: `${h}%` }} />
                      ))}
                    </div>
                  )}
                  {visual === "bars" && (
                    <div className="mt-5 flex items-end gap-1 h-14">
                      {[60, 40, 80, 55, 95, 70, 85, 60, 90, 75].map((h, i) => (
                        <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-pink-500/40 to-rose-500/40" style={{ height: `${h}%` }} />
                      ))}
                    </div>
                  )}
                  {visual === "shield" && (
                    <div className="mt-5 flex gap-2 flex-wrap">
                      {["SOC 2", "GDPR", "ISO 27001", "AES-256"].map((b) => (
                        <span key={b} className="text-[10px] px-2 py-1 rounded-full glass text-white/70 font-medium">{b}</span>
                      ))}
                    </div>
                  )}
                  {visual === "people" && (
                    <div className="mt-5 flex -space-x-2">
                      {["bg-pink-500", "bg-violet-500", "bg-cyan-500", "bg-emerald-500", "bg-amber-500"].map((c, i) => (
                        <div key={i} className={`w-7 h-7 rounded-full ${c} border-2 border-[#0a0824] flex items-center justify-center text-[9px] font-bold text-white`}>
                          {String.fromCharCode(65 + i)}
                        </div>
                      ))}
                      <div className="w-7 h-7 rounded-full bg-white/10 border-2 border-[#0a0824] flex items-center justify-center text-[9px] font-bold text-white/60">
                        +42
                      </div>
                    </div>
                  )}
                  {visual === "clock" && (
                    <div className="mt-5 flex items-center gap-2 text-xs">
                      <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-white/60">Clocked in at 9:02 AM</span>
                    </div>
                  )}
                  {visual === "calendar" && (
                    <div className="mt-5 flex gap-1">
                      {["M", "T", "W", "T", "F"].map((d, i) => (
                        <div key={i} className={`flex-1 h-9 rounded-lg ${i === 2 ? "bg-amber-500/30 border border-amber-400/50" : "glass"} flex items-center justify-center text-[10px] font-semibold text-white/70`}>
                          {d}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Module showcase ───────────── */}
      <section id="modules" className="py-24 px-6 border-y border-white/5">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold text-violet-400 uppercase tracking-widest">Modules</span>
              <h2 className="mt-3 text-4xl md:text-5xl font-black tracking-tight leading-[1.1]">
                Explore the platform. <span className="gradient-text">One module at a time.</span>
              </h2>
              <p className="mt-4 text-white/60">
                Select a module to discover what your team can do. Availability depends on your plan and permissions.
              </p>
            </div>
          </Reveal>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
            <div className="grid max-h-64 grid-cols-1 gap-2 overflow-y-auto sm:grid-cols-2 lg:max-h-none" aria-label="Choose a module">
              {MODULES.map(({ icon: Icon, label }, i) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={selectedModule === i}
                  onClick={() => setSelectedModule(i)}
                  className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                    selectedModule === i ? "border-cyan-400/60 bg-cyan-400/10 text-white" : "border-white/10 bg-white/5 text-white/70 hover:border-white/30 hover:text-white"
                  }`}
                >
                  <Icon size={18} className="shrink-0 text-cyan-400" />
                  {label}
                </button>
              ))}
            </div>
            <div className="glass rounded-2xl p-5 sm:p-7 lg:sticky lg:top-24" aria-live="polite">
              <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">Service details</span>
              <h3 className="mt-3 text-2xl font-bold">{activeModule.label}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{activeModule.description}</p>
              <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#100e2d]">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
                  <div className="flex gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-rose-400/70" />
                    <span className="h-2 w-2 rounded-full bg-amber-400/70" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
                  </div>
                  <span className="text-xs text-white/50">Illustrative preview</span>
                </div>
                <div className="p-4 sm:p-6">
                  <div className="text-xs font-semibold uppercase tracking-wider text-white/40">Workspace</div>
                  <div className="mt-2 text-lg font-bold">{activeModule.label}</div>
                  <div className="mt-5 space-y-3">
                    {activeModule.items.map((item) => (
                      <div key={item} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3">
                        <CheckCircle size={16} className="shrink-0 text-cyan-400" />
                        <span className="text-sm text-white/80">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-3 text-xs text-white/45">Preview is illustrative, not an application screenshot.</p>
            </div>
          </div>
          <figure className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <figcaption className="px-5 py-4 sm:px-7">
              <h3 className="font-bold">Dashboard screenshot</h3>
              <p className="mt-1 text-sm text-white/60">A preview account showing the HR workspace and service navigation. The module previews above are illustrative.</p>
            </figcaption>
            <img
              src={`${import.meta.env.BASE_URL}dashboard-demo.png`}
              alt="HR dashboard with a preview user and links to core HR, hiring, payroll, projects and social services"
              loading="lazy"
              className="block h-auto w-full"
            />
          </figure>
        </div>
      </section>

      {/* ───────────── Pricing ───────────── */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Pricing</span>
              <h2 className="mt-3 text-4xl md:text-5xl font-black tracking-tight leading-[1.1]">
                Simple, transparent pricing.
              </h2>
              <p className="mt-4 text-white/60">
                Per-user pricing. No hidden fees. 14-day free trial on every plan.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {PLANS.map((plan, i) => {
              const Inner = (
                <div className={`h-full rounded-2xl p-7 ${plan.popular ? "" : "glass"}`}>
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white text-[#0a0824] text-[11px] font-bold shadow-lg">
                      Most popular
                    </div>
                  )}
                  <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                  <p className="mt-1 text-sm text-white/55">{plan.desc}</p>

                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="text-4xl font-black text-white">{plan.price}</span>
                    {plan.per && <span className="text-sm text-white/50">{plan.per}</span>}
                  </div>

                  <button
                    onClick={() => go("/login")}
                    className={`mt-6 w-full py-2.5 rounded-xl text-sm font-semibold transition-all ${
                      plan.popular
                        ? "bg-white text-[#0a0824] hover:bg-white/90 shadow-lg"
                        : "glass text-white hover:bg-white/10"
                    }`}
                  >
                    {plan.cta}
                  </button>

                  <ul className="mt-6 space-y-2.5">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <CheckCircle size={16} className={`flex-shrink-0 mt-0.5 ${plan.popular ? "text-cyan-400" : "text-emerald-400"}`} />
                        <span className="text-white/70">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );

              return (
                <Reveal key={plan.name} delay={i * 100}>
                  {plan.popular ? (
                    <div className="relative animated-border rounded-2xl p-[2px] shadow-2xl shadow-violet-500/20">
                      <div className="relative rounded-2xl bg-[#0e0b2e] overflow-hidden">
                        {Inner}
                      </div>
                    </div>
                  ) : (
                    <div className="relative h-full">{Inner}</div>
                  )}
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={300}>
            <p className="mt-10 text-center text-xs text-white/40">
              All plans include the 14-day free trial · No credit card required · Cancel anytime
            </p>
          </Reveal>
        </div>
      </section>

      {/* ───────────── Testimonials ───────────── */}
      <section id="testimonials" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs font-bold text-pink-400 uppercase tracking-widest">Customers</span>
              <h2 className="mt-3 text-4xl md:text-5xl font-black tracking-tight leading-[1.1]">
                Loved by HR teams.
              </h2>
              <div className="mt-4 flex items-center justify-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
                <span className="ml-2 text-sm text-white/60 font-medium">4.9 / 5 from 500+ reviews</span>
              </div>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 100}>
                <div className="glass rounded-2xl p-6 h-full hover:border-white/20 transition-colors">
                  <div className="text-4xl text-white/15 font-serif leading-none mb-2">&ldquo;</div>
                  <p className="text-sm text-white/75 leading-relaxed">{t.quote}</p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.accent} flex items-center justify-center text-white text-xs font-bold shadow-lg`}>
                      {t.initials}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">{t.name}</div>
                      <div className="text-xs text-white/50">{t.role}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Final CTA ───────────── */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <div className="relative rounded-3xl glass-strong p-12 md:p-16 text-center overflow-hidden">
              {/* gradient blobs inside */}
              <div className="absolute -top-24 -left-24 w-64 h-64 rounded-full bg-cyan-500/30 blur-[100px] animate-pulse-glow" />
              <div className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-pink-500/30 blur-[100px] animate-pulse-glow" style={{ animationDelay: "1s" }} />

              <div className="relative">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 via-violet-500 to-pink-500 mb-6 shadow-2xl shadow-violet-500/40 animate-float-slow">
                  <Rocket size={24} className="text-white" />
                </div>
                <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-[1.1]">
                  Ready to transform your HR?
                </h2>
                <p className="mt-4 text-base md:text-lg text-white/60 max-w-xl mx-auto">
                  Join 500+ companies that run their entire workforce on RubicHRMS.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={() => go("/login")}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-cyan-500 via-violet-500 to-pink-500 hover:opacity-95 shadow-2xl shadow-violet-500/40 transition-all hover:-translate-y-0.5"
                  >
                    Start your free trial
                    <ArrowRight size={16} />
                  </button>
                  <button
                    onClick={() => go("/login")}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-white glass hover:bg-white/10 transition-all hover:-translate-y-0.5"
                  >
                    Sign in
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────── Footer ───────────── */}
      <footer className="border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-4 gap-10">
            <div>
              <Link to="/" className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 via-violet-500 to-pink-500 flex items-center justify-center">
                  <span className="text-white font-black text-xs">R</span>
                </div>
                <span className="text-base font-bold text-white">RubicHRMS</span>
              </Link>
              <p className="text-sm text-white/50 leading-relaxed">
                One platform to run your entire workforce. Built for growing companies in India.
              </p>
              <div className="mt-5 flex items-center gap-2">
                <a href="#" aria-label="LinkedIn" className="w-8 h-8 rounded-lg glass hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors">
                  <Briefcase size={14} />
                </a>
                <a href="#" aria-label="Twitter / X" className="w-8 h-8 rounded-lg glass hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors">
                  <MessageCircle size={14} />
                </a>
                <a href="#" aria-label="GitHub" className="w-8 h-8 rounded-lg glass hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors">
                  <Code2 size={14} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="text-white/50 hover:text-white transition-colors">Features</a></li>
                <li><a href="#modules" className="text-white/50 hover:text-white transition-colors">Modules</a></li>
                <li><a href="#pricing" className="text-white/50 hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="text-white/50 hover:text-white transition-colors">Changelog</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-white/50 hover:text-white transition-colors">About</a></li>
                <li><a href="/careers" className="text-white/50 hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="text-white/50 hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="text-white/50 hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white mb-4">Get in touch</h4>
              <ul className="space-y-2.5 text-sm">
                <li className="flex items-center gap-2 text-white/50"><Mail size={13} /> hello@rubichrms.com</li>
                <li className="flex items-center gap-2 text-white/50"><Phone size={13} /> +91 98765 43210</li>
                <li className="flex items-start gap-2 text-white/50"><MapPin size={13} className="mt-0.5" /> Bengaluru, India</li>
              </ul>
              <Link to="/super_admin/login" className="inline-block mt-4 text-xs text-white/30 hover:text-white/60 transition-colors">
                Super Admin Portal →
              </Link>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
            <div>© {new Date().getFullYear()} RubicHRMS. All rights reserved.</div>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Security</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}