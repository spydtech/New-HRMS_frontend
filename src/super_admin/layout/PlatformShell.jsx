import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Building2, CreditCard, LayoutDashboard, LifeBuoy, LogOut, Megaphone, Menu, MessageSquare, Receipt, Share2, Sparkles, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/slices/authSlice";
import AuthService from "../../services/authService";

const NAV = [
  { to: "/super_admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/super_admin/companies", label: "Companies", icon: Building2 },
  { to: "/super_admin/plans", label: "Plans", icon: Sparkles },
  { to: "/super_admin/offers", label: "Campaigns & offers", icon: Megaphone },
  { to: "/super_admin/social", label: "Social hub", icon: Share2 },
  { to: "/super_admin/subscriptions", label: "Subscriptions", icon: CreditCard },
  { to: "/super_admin/invoices", label: "Invoices", icon: Receipt },
  { to: "/super_admin/payments", label: "Payments", icon: Receipt },
  { to: "/super_admin/support", label: "Support", icon: LifeBuoy },
  { to: "/super_admin/enquiries", label: "Website enquiries", icon: MessageSquare },
];

export function PlatformShell() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const [navigationOpen, setNavigationOpen] = useState(false);

  useEffect(() => {
    if (!navigationOpen) return undefined;
    const closeOnBack = (event) => {
      if (!window.matchMedia("(max-width: 639px)").matches) return;
      event.preventDefault();
      setNavigationOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setNavigationOpen(false);
    };
    window.addEventListener("hrms:back", closeOnBack);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("hrms:back", closeOnBack);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [navigationOpen]);

  const handleLogout = async () => {
    await AuthService.logout();
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  return (
    <div className="flex min-h-screen">
      {navigationOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setNavigationOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/40 sm:hidden"
        />
      )}
      <aside
        id="platform-navigation"
        className={`fixed inset-y-0 left-0 z-50 flex w-60 max-w-[85vw] flex-col overflow-y-auto border-r backdrop-blur-2xl transition-transform sm:sticky sm:top-0 sm:z-auto sm:h-screen sm:shrink-0 sm:translate-x-0 ${
          navigationOpen ? "translate-x-0" : "invisible -translate-x-full sm:visible"
        }`}
        style={{
          background: "var(--glass-bg)",
          color: "var(--glass-text)",
          borderColor: "var(--glass-border)",
          boxShadow: "var(--glass-shadow)",
        }}
      >
        <div className="flex items-center justify-between border-b px-5 py-5" style={{ borderColor: "var(--glass-border)" }}>
          <div>
            <div className="text-xs text-slate-500">SpydTech HRMS</div>
            <div className="text-lg font-semibold text-slate-900">Super Admin</div>
          </div>
          <button type="button" onClick={() => setNavigationOpen(false)} aria-label="Close navigation" className="rounded-lg p-2 sm:hidden">
            <X size={20} />
          </button>
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={() => setNavigationOpen(false)} aria-label={label} title={label} className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                isActive ? "bg-primary-soft text-primary" : "text-slate-600 hover:bg-white/50 hover:text-slate-900"
              }`}>
                <Icon size={18} className="shrink-0" /> <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="border-t p-3" style={{ borderColor: "var(--glass-border)" }}>
          <div className="mb-2 truncate px-2 text-xs text-slate-500">{user?.email}</div>
          <button onClick={handleLogout} aria-label="Sign out" title="Sign out" className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-white/50 hover:text-slate-900">
            <LogOut size={16} className="shrink-0" /> <span>Sign out</span>
          </button>
        </div>
      </aside>
      <main className="relative min-w-0 flex-1 overflow-auto app-bg-tint">
        <div className="flex items-center gap-3 border-b px-4 py-3 sm:hidden" style={{ borderColor: "var(--glass-border)" }}>
          <button type="button" onClick={() => setNavigationOpen(true)} aria-label="Open navigation" aria-controls="platform-navigation" aria-expanded={navigationOpen} className="rounded-lg p-2">
            <Menu size={20} />
          </button>
          <span className="text-sm font-semibold">Super Admin</span>
        </div>
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-8 sm:py-8"><Outlet /></div>
      </main>
    </div>
  );
}







