import { useEffect, useState } from "react";
import { authAPI, companyInfoAPI, companySettingsAPI, orgService } from "../../../services/api";

export default function MyIdCard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [profile, company, settings, organization] = await Promise.all([
          authAPI.getProfile(),
          companyInfoAPI.get(),
          companySettingsAPI.getIdCardSettings(),
          orgService.getFlat(),
        ]);
        const user = profile.data?.data;
        if (!user?.id || !Array.isArray(organization) || !company.data || !settings.data) {
          throw new Error("Invalid ID card data received.");
        }
        const assignment = organization.find((entry) => String(entry.user_id) === String(user.id));
        if (active) setData({ user, company: company.data, settings: settings.data, assignment });
      } catch {
        if (active) setError("Unable to load your ID card. Please check your connection and try again.");
      }
    })();
    return () => { active = false; };
  }, []);

  if (error) return <p role="alert" className="m-4 rounded-xl bg-rose-50 p-4 text-rose-700">{error}</p>;
  if (!data) return <p className="p-4 text-slate-500">Loading your ID card...</p>;

  const { user, company, settings, assignment } = data;
  const primary = settings.primary_color || "#E65F2B";
  const secondary = settings.secondary_color || "#FFC252";
  const template = settings.template_id;
  const isDark = template === "executive";
  const gradient = `linear-gradient(135deg, ${primary}, ${secondary})`;
  const name = user.name || "Name not available";
  const designation = assignment?.designation || user.designation || "Not assigned";

  return (
    <section className="mx-auto max-w-lg p-4 sm:p-6">
      <h2 className="text-xl font-bold text-slate-900">My ID card</h2>
      <p className="mt-1 text-sm text-slate-600">Card preview based on your current profile and company settings. Contact HR for an issued card.</p>
      <div className={`mx-auto mt-6 w-full max-w-[300px] overflow-hidden rounded-2xl shadow-lg ring-1 ring-slate-200 ${isDark ? "bg-slate-900" : "bg-white"}`}
        style={template === "modern" ? { borderLeft: `10px solid ${primary}` } : template === "minimal" ? { border: `2px solid ${primary}` } : undefined}>
        <div className="px-5 pb-12 pt-5 text-center" style={{ background: template === "minimal" ? "white" : gradient, color: template === "minimal" ? primary : settings.text_color || "#FFFFFF" }}>
          <p className="text-xs font-bold uppercase">{settings.company_name?.trim() || company.companyName || company.name || "Company not available"}</p>
          <p className="text-[10px] uppercase opacity-75">Employee Identity Card</p>
        </div>
        <div className="-mt-9 flex flex-col items-center px-5 pb-5 text-center">
          {user.profileImage
            ? <img src={user.profileImage} alt="" className="h-20 w-20 rounded-full border-4 border-white object-cover shadow-md" />
            : <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white text-xl font-bold text-white" style={{ background: gradient }}>{name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase()}</div>}
          <h3 className={`mt-3 text-base font-bold ${isDark ? "text-white" : "text-slate-900"}`}>{name}</h3>
          <p className="text-xs font-semibold" style={{ color: primary }}>{designation}</p>
          <div className={`mt-4 w-full space-y-2 border-t pt-3 text-xs ${isDark ? "text-slate-200" : "text-slate-700"}`}>
            <div className="flex justify-between gap-3"><span>ID Number</span><span>{user.employee_id || "Not assigned"}</span></div>
            <div className="flex justify-between gap-3"><span>Department</span><span>{assignment?.department || "Not assigned"}</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
