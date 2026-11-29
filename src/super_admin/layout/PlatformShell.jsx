import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Building2, CreditCard, LayoutDashboard, LogOut, Receipt, Sparkles } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/slices/authSlice";
import AuthService from "../../services/authService";

const NAV = [
  { to: "/super_admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/super_admin/companies", label: "Companies", icon: Building2 },
  { to: "/super_admin/plans", label: "Plans", icon: Sparkles },
  { to: "/super_admin/subscriptions", label: "Subscriptions", icon: CreditCard },
  { to: "/super_admin/invoices", label: "Invoices", icon: Receipt },
  { to: "/super_admin/payments", label: "Payments", icon: Receipt },
];

export function PlatformShell() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const handleLogout = async () => {
    await AuthService.logout();
    dispatch(logout());
    navigate("/super_admin/login");
  };

  return (
    <div className="flex min-h-screen">
      <aside className="flex w-60 flex-col bg-black text-white">
        <div className="border-b border-white/10 px-5 py-5">
          <div className="text-xs text-white/50">SpydTech HRMS</div>
          <div className="text-lg font-semibold">Super Admin</div>
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                isActive ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5 hover:text-white"
              }`}>
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-white/10 p-3">
          <div className="mb-2 px-2 text-xs text-white/50">{user?.email}</div>
          <button onClick={handleLogout} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-white">
            <LogOut size={16} /> Sign out
          </button>
        </div>
      </aside>
      <main className="flex-1 overflow-auto bg-[#f7f7f8]">
        <div className="mx-auto max-w-6xl p-8"><Outlet /></div>
      </main>
    </div>
  );
}







