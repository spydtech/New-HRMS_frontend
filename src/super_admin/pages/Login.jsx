import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../../store/slices/authSlice";

export default function SuperAdminLogin() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error } = useSelector((state) => state.auth);
  const [email, setEmail] = useState("admin@spyd-tech.com");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(login({ email, password }));
    if (login.fulfilled.match(result)) {
      if (result.payload.user.role === "super_admin") navigate("/super_admin");
      else alert("Access Denied: You are not a super admin.");
    }
  };

  return (
    <div className="login-shell flex min-h-screen items-center justify-center p-4 sm:p-8">
      <form onSubmit={handleSubmit} className="login-card w-full max-w-sm space-y-5 p-7 sm:p-9">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-violet-100/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-violet-700">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
            SpydTech HRMS
          </div>
          <h1 className="text-2xl font-semibold text-slate-900">Super Admin Portal</h1>
          <p className="mt-1 text-sm text-slate-600">Sign in to manage your platform.</p>
        </div>
        <label className="block space-y-1.5 text-sm font-medium text-slate-700">
          Email address
          <input className="input w-full rounded-xl border px-3 py-2.5" placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="username" />
        </label>
        <label className="block space-y-1.5 text-sm font-medium text-slate-700">
          Password
          <input className="input w-full rounded-xl border px-3 py-2.5" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
        </label>
        {error && <div className="text-sm text-red-600">{error}</div>}
        <button disabled={isLoading} className="login-submit w-full px-3 py-3 text-sm font-semibold disabled:opacity-60">
          {isLoading ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}