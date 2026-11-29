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
    <div className="flex min-h-screen items-center justify-center bg-[#f7f7f8] p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-8 shadow-sm">
        <div>
          <div className="text-xs uppercase tracking-wide text-muted">SpydTech HRMS</div>
          <h1 className="text-2xl font-semibold">Super Admin Portal</h1>
        </div>
        <input className="input w-full rounded-lg border p-2" placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className="input w-full rounded-lg border p-2" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error && <div className="text-sm text-red-600">{error}</div>}
        <button disabled={isLoading} className="w-full rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60">
          {isLoading ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}