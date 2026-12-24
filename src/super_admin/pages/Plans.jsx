// import { useState } from "react";
// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// import { Plus } from "lucide-react";
// import { platformAPI } from "../../services/api";
// import { Button } from "../ui/Button";
// import { Input } from "../ui/Input";
// import { Modal } from "../ui/Modal";
// import { Badge } from "../ui/Badge";
// import { Card } from "../ui/Card";
// import { useToast } from "../ui/Toast";
// import { money, extractError } from "../../lib/format";

// export default function PlansPage() {
//   const qc = useQueryClient();
//   const toast = useToast();
//   const { data } = useQuery({ queryKey: ["plans"], queryFn: () => platformAPI.getPlans().then((res) => res.data) });
//   const [open, setOpen] = useState(false);

//   const create = useMutation({
//     mutationFn: (body) => platformAPI.createPlan(body).then((res) => res.data),
//     onSuccess: () => { toast.success("Plan created"); qc.invalidateQueries({ queryKey: ["plans"] }); setOpen(false); },
//     onError: (e) => toast.error(extractError(e)),
//   });

//   const toggle = useMutation({
//     mutationFn: ({ id, is_active }) => platformAPI.updatePlan(id, { is_active }).then((res) => res.data),
//     onSuccess: () => { toast.success("Plan updated"); qc.invalidateQueries({ queryKey: ["plans"] }); },
//   });

//   return (
//     <div className="space-y-4">
//       <div className="flex items-center justify-between">
//         <h1 className="text-2xl font-semibold">Plans</h1>
//         <Button onClick={() => setOpen(true)}><Plus size={16} /> New plan</Button>
//       </div>
//       <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
//         {data?.data?.map((p) => (
//           <Card key={p.id} className="p-5">
//             <div className="flex items-center justify-between">
//               <div className="font-semibold">{p.name}</div>
//               <Badge color={p.is_active ? "green" : "gray"}>{p.is_active ? "Active" : "Inactive"}</Badge>
//             </div>
//             <div className="mt-2 text-2xl font-semibold">
//               {money(p.price, p.currency)}<span className="text-sm font-normal text-muted"> / {p.interval}</span>
//             </div>
//             <div className="mt-3 text-sm text-muted">Up to {p.max_employees} employees · {p.max_admins} admins</div>
//             <ul className="mt-3 space-y-1 text-sm">
//               {Object.entries(p.features).map(([k, v]) => (<li key={k} className={v ? "text-ink" : "text-muted line-through"}>{k}</li>))}
//             </ul>
//             <Button variant="ghost" className="mt-4 w-full" onClick={() => toggle.mutate({ id: p.id, is_active: !p.is_active })}>
//               {p.is_active ? "Deactivate" : "Activate"}
//             </Button>
//           </Card>
//         ))}
//       </div>

//       <Modal open={open} onClose={() => setOpen(false)} title="New plan" footer={
//         <>
//           <Button variant="ghost" onClick={() => setOpen(false)} type="button">Cancel</Button>
//           <Button form="plan-form" type="submit" disabled={create.isPending}>{create.isPending ? "Creating…" : "Create"}</Button>
//         </>
//       }>
//         <PlanForm onSubmit={(body) => create.mutate(body)} />
//       </Modal>
//     </div>
//   );
// }

// function PlanForm({ onSubmit }) {
//   const [form, setForm] = useState({ name: "", code: "", price: 999, interval: "monthly", trial_days: 14, max_employees: 25, max_admins: 2, description: "", features: { payroll: false, attendance: true, leave: true } });
//   const submit = (e) => { e.preventDefault(); onSubmit(form); };

//   return (
//     <form id="plan-form" onSubmit={submit} className="space-y-3">
//       <div className="grid grid-cols-2 gap-3">
//         <Input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
//         <Input placeholder="Code" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toLowerCase() })} required />
//         <Input type="number" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
//         <select className="rounded border p-2" value={form.interval} onChange={(e) => setForm({ ...form, interval: e.target.value })}>
//           <option value="monthly">Monthly</option>
//           <option value="yearly">Yearly</option>
//         </select>
//         <Input type="number" placeholder="Max employees" value={form.max_employees} onChange={(e) => setForm({ ...form, max_employees: Number(e.target.value) })} />
//         <Input type="number" placeholder="Max admins" value={form.max_admins} onChange={(e) => setForm({ ...form, max_admins: Number(e.target.value) })} />
//         <Input type="number" placeholder="Trial days" value={form.trial_days} onChange={(e) => setForm({ ...form, trial_days: Number(e.target.value) })} />
//         <Input className="col-span-2" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
//       </div>
//       <div className="border-t pt-3">
//         <div className="mb-2 text-sm font-medium">Features</div>
//         <div className="grid grid-cols-2 gap-2 text-sm">
//           {Object.keys(form.features).map((k) => (
//             <label key={k} className="flex items-center gap-2">
//               <input type="checkbox" checked={form.features[k]} onChange={(e) => setForm({ ...form, features: { ...form.features, [k]: e.target.checked } })} />
//               {k}
//             </label>
//           ))}
//         </div>
//       </div>
//     </form>
//   );
// }




// // src/super_admin/pages/PlansPage.jsx
// import { useState } from "react";
// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// import { Plus } from "lucide-react";
// import { platformAPI } from "../../services/api";
// import { Button } from "../ui/Button";
// import { Input } from "../ui/Input";
// import { Modal } from "../ui/Modal";
// import { Badge } from "../ui/Badge";
// import { Card } from "../ui/Card";
// import { useToast } from "../ui/Toast";
// import { money, extractError } from "../../lib/format";

// const unwrapItems = (payload) => {
//   if (!payload) return [];
//   if (Array.isArray(payload)) return payload;
//   if (Array.isArray(payload.items)) return payload.items;
//   if (Array.isArray(payload?.data?.items)) return payload.data.items;
//   if (Array.isArray(payload?.data)) return payload.data;
//   return [];
// };

// export default function PlansPage() {
//   const qc = useQueryClient();
//   const toast = useToast();
//   const { data } = useQuery({
//     queryKey: ["plans"],
//     queryFn: () => platformAPI.getPlans().then((res) => res.data),
//   });
//   const [open, setOpen] = useState(false);

//   const plans = unwrapItems(data);

//   const create = useMutation({
//     mutationFn: (body) => platformAPI.createPlan(body).then((res) => res.data),
//     onSuccess: () => {
//       toast.success("Plan created");
//       qc.invalidateQueries({ queryKey: ["plans"] });
//       setOpen(false);
//     },
//     onError: (e) => toast.error(extractError(e)),
//   });

//   const toggle = useMutation({
//     mutationFn: ({ id, is_active }) =>
//       platformAPI.updatePlan(id, { is_active }).then((res) => res.data),
//     onSuccess: () => {
//       toast.success("Plan updated");
//       qc.invalidateQueries({ queryKey: ["plans"] });
//     },
//   });

//   return (
//     <div className="space-y-4">
//       <div className="flex items-center justify-between">
//         <h1 className="text-2xl font-semibold">Plans</h1>
//         <Button onClick={() => setOpen(true)}>
//           <Plus size={16} /> New plan
//         </Button>
//       </div>

//       {plans.length === 0 && (
//         <Card className="p-8 text-center text-sm text-muted">
//           No plans yet — click <strong>New plan</strong> to create one.
//         </Card>
//       )}

//       <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
//         {plans.map((p) => (
//           <Card key={p.id} className="p-5">
//             <div className="flex items-center justify-between">
//               <div className="font-semibold">{p.name}</div>
//               <Badge color={p.is_active ? "green" : "gray"}>
//                 {p.is_active ? "Active" : "Inactive"}
//               </Badge>
//             </div>
//             <div className="mt-2 text-2xl font-semibold">
//               {money(p.price, p.currency)}
//               <span className="text-sm font-normal text-muted">
//                 {" "}
//                 / {p.interval}
//               </span>
//             </div>
//             <div className="mt-3 text-sm text-muted">
//               Up to {p.max_employees} employees · {p.max_admins} admins
//             </div>
//             <ul className="mt-3 space-y-1 text-sm">
//               {Object.entries(p.features || {}).map(([k, v]) => (
//                 <li
//                   key={k}
//                   className={v ? "text-ink" : "text-muted line-through"}
//                 >
//                   {k}
//                 </li>
//               ))}
//             </ul>
//             <Button
//               variant="ghost"
//               className="mt-4 w-full"
//               onClick={() => toggle.mutate({ id: p.id, is_active: !p.is_active })}
//             >
//               {p.is_active ? "Deactivate" : "Activate"}
//             </Button>
//           </Card>
//         ))}
//       </div>

//       <Modal
//         open={open}
//         onClose={() => setOpen(false)}
//         title="New plan"
//         footer={
//           <>
//             <Button variant="ghost" onClick={() => setOpen(false)} type="button">
//               Cancel
//             </Button>
//             <Button form="plan-form" type="submit" disabled={create.isPending}>
//               {create.isPending ? "Creating…" : "Create"}
//             </Button>
//           </>
//         }
//       >
//         <PlanForm onSubmit={(body) => create.mutate(body)} />
//       </Modal>
//     </div>
//   );
// }

// function PlanForm({ onSubmit }) {
//   const [form, setForm] = useState({
//     name: "",
//     code: "",
//     price: 999,
//     interval: "monthly",
//     trial_days: 14,
//     max_employees: 25,
//     max_admins: 2,
//     description: "",
//     features: { payroll: false, attendance: true, leave: true },
//   });
//   const submit = (e) => {
//     e.preventDefault();
//     onSubmit(form);
//   };

//   return (
//     <form id="plan-form" onSubmit={submit} className="space-y-3">
//       <div className="grid grid-cols-2 gap-3">
//         <Input
//           placeholder="Name"
//           value={form.name}
//           onChange={(e) => setForm({ ...form, name: e.target.value })}
//           required
//         />
//         <Input
//           placeholder="Code"
//           value={form.code}
//           onChange={(e) =>
//             setForm({ ...form, code: e.target.value.toLowerCase() })
//           }
//           required
//         />
//         <Input
//           type="number"
//           placeholder="Price"
//           value={form.price}
//           onChange={(e) =>
//             setForm({ ...form, price: Number(e.target.value) })
//           }
//         />
//         <select
//           className="rounded border p-2"
//           value={form.interval}
//           onChange={(e) => setForm({ ...form, interval: e.target.value })}
//         >
//           <option value="monthly">Monthly</option>
//           <option value="yearly">Yearly</option>
//         </select>
//         <Input
//           type="number"
//           placeholder="Max employees"
//           value={form.max_employees}
//           onChange={(e) =>
//             setForm({ ...form, max_employees: Number(e.target.value) })
//           }
//         />
//         <Input
//           type="number"
//           placeholder="Max admins"
//           value={form.max_admins}
//           onChange={(e) =>
//             setForm({ ...form, max_admins: Number(e.target.value) })
//           }
//         />
//         <Input
//           type="number"
//           placeholder="Trial days"
//           value={form.trial_days}
//           onChange={(e) =>
//             setForm({ ...form, trial_days: Number(e.target.value) })
//           }
//         />
//         <Input
//           className="col-span-2"
//           placeholder="Description"
//           value={form.description}
//           onChange={(e) => setForm({ ...form, description: e.target.value })}
//         />
//       </div>
//       <div className="border-t pt-3">
//         <div className="mb-2 text-sm font-medium">Features</div>
//         <div className="grid grid-cols-2 gap-2 text-sm">
//           {Object.keys(form.features).map((k) => (
//             <label key={k} className="flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 checked={form.features[k]}
//                 onChange={(e) =>
//                   setForm({
//                     ...form,
//                     features: { ...form.features, [k]: e.target.checked },
//                   })
//                 }
//               />
//               {k}
//             </label>
//           ))}
//         </div>
//       </div>
//     </form>
//   );
// }






// src/super_admin/pages/PlansPage.jsx
import { useState } from "react";
import PropTypes from "prop-types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Pencil, Plus } from "lucide-react";
import { platformAPI } from "../../services/api";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Modal } from "../ui/Modal";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";
import { useToast } from "../ui/Toast";
import { money, extractError } from "../../lib/format";

const unwrapItems = (payload) => {
  if (!payload) return [];
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload.items)) return payload.items;
  if (Array.isArray(payload?.data?.items)) return payload.data.items;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
};

export default function PlansPage() {
  const qc = useQueryClient();
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["plans"],
    queryFn: () => platformAPI.getPlans().then((res) => res.data),
  });

  const plans = unwrapItems(data);

  const create = useMutation({
    mutationFn: (body) => platformAPI.createPlan(body).then((res) => res.data),
    onSuccess: () => {
      toast.success("Plan created");
      qc.invalidateQueries({ queryKey: ["plans"] });
      setOpen(false);
    },
    onError: (e) => toast.error(extractError(e)),
  });

  const toggle = useMutation({
    mutationFn: ({ id, is_active }) =>
      platformAPI.updatePlan(id, { is_active }).then((res) => res.data),
    onSuccess: () => {
      toast.success("Plan updated");
      qc.invalidateQueries({ queryKey: ["plans"] });
    },
    onError: (e) => toast.error(extractError(e)),
  });

  const update = useMutation({
    mutationFn: ({ id, body }) =>
      platformAPI.updatePlan(id, body).then((res) => res.data),
    onSuccess: () => {
      toast.success("Plan settings saved");
      qc.invalidateQueries({ queryKey: ["plans"] });
      qc.invalidateQueries({ queryKey: ["companies"] });
      qc.invalidateQueries({ queryKey: ["companies-all"] });
      setOpen(false);
      setEditingPlan(null);
    },
    onError: (e) => toast.error(extractError(e)),
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold sm:text-3xl">Plans</h1>
          <p className="text-sm text-muted">
            Manage pricing, billing intervals, seat limits, trial periods and included modules.
          </p>
        </div>
        <Button className="w-full sm:w-auto" onClick={() => { setEditingPlan(null); setOpen(true); }}>
          <Plus size={16} /> New plan
        </Button>
      </div>

      {isLoading && (
        <Card className="p-8 text-center text-sm text-muted">Loading plans…</Card>
      )}
      {isError && <p role="alert" className="rounded-lg bg-rose-50 p-4 text-sm text-rose-700">{extractError(error)}</p>}

      {!isLoading && !isError && plans.length === 0 && (
        <Card className="p-8 text-center text-sm text-muted">
          No plans yet — click <strong>New plan</strong> to create one.
        </Card>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {plans.map((p) => (
          <Card key={p.id} className="flex flex-col p-5">
            <div className="flex items-center justify-between">
              <div className="text-lg font-semibold">{p.name}</div>
              <Badge color={p.is_active ? "green" : "gray"}>
                {p.is_active ? "Active" : "Inactive"}
              </Badge>
            </div>

            <div className="mt-2 text-2xl font-semibold">
              {money(p.price, p.currency)}
              <span className="text-sm font-normal text-muted">
                {" "}base / {p.interval}
              </span>
            </div>

            <div className="mt-1 text-xs text-muted">
              {p.per_user_pricing
                ? `${money(p.per_employee_price, p.currency)} per additional employee · ${p.included_employees} included`
                : "Flat plan price; no per-employee charge"}
            </div>

            <div className="mt-3 text-sm text-muted">
              Max {p.max_employees} employees · {p.max_admins} admins · {p.trial_days || 0} trial days
            </div>

            {p.service_prices && Object.keys(p.service_prices).length > 0 && (
              <div className="mt-3">
                <div className="text-xs font-semibold text-gray-700 mb-1">
                  Add-on services
                </div>
                <ul className="space-y-1 text-xs text-muted">
                  {Object.entries(p.service_prices).map(([k, v]) => (
                    <li key={k} className="flex justify-between">
                      <span className="capitalize">{k}</span>
                      <span className="font-medium text-ink">
                        {Number(v) > 0 ? money(v, p.currency) : "Free"}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <ul className="mt-3 space-y-1 text-sm">
              {Object.entries(p.features || {}).map(([k, v]) => (
                <li key={k} className={v ? "text-ink" : "text-muted line-through"}>
                  {k}
                </li>
              ))}
            </ul>

            <Button
              type="button"
              variant="ghost"
              className="mt-auto w-full"
              onClick={() => {
                setEditingPlan(p);
                setOpen(true);
              }}
            >
              <Pencil size={15} /> Edit plan
            </Button>
            <Button
              variant="ghost"
              className="mt-2 w-full"
              onClick={() => toggle.mutate({ id: p.id, is_active: !p.is_active })}
              disabled={toggle.isPending}
            >
              {p.is_active ? "Deactivate" : "Activate"}
            </Button>
          </Card>
        ))}
      </div>

      <Modal
        open={open}
        onClose={() => { setOpen(false); setEditingPlan(null); }}
        title={editingPlan ? `Edit ${editingPlan.name}` : "New subscription plan"}
        footer={
          <>
            <Button variant="ghost" onClick={() => { setOpen(false); setEditingPlan(null); }} type="button">
              Cancel
            </Button>
            <Button form="plan-form" type="submit" disabled={create.isPending || update.isPending}>
              {create.isPending || update.isPending
                ? "Saving…"
                : editingPlan ? "Save changes" : "Create"}
            </Button>
          </>
        }
      >
        <PlanForm
          key={editingPlan?.id ?? "new-plan"}
          initialValues={editingPlan}
          onSubmit={(body) => {
            if (editingPlan) {
              const editableBody = { ...body };
              delete editableBody.code;
              update.mutate({ id: editingPlan.id, body: editableBody });
            } else {
              create.mutate(body);
            }
          }}
        />
      </Modal>
    </div>
  );
}

function PlanForm({ initialValues, onSubmit }) {
  const [form, setForm] = useState(() => {
    const defaults = {
      name: "",
      code: "",
      price: 0,
      currency: "INR",
      per_user_pricing: true,
      included_employees: 0,
      per_employee_price: 99,
      interval: "monthly",
      trial_days: 0,
      max_employees: 25,
      max_admins: 2,
      description: "",
      service_prices: { payroll: 0, hiring: 0, projects: 0, attendance: 0, social: 0 },
      features: { payroll: false, attendance: true, leave: true },
    };
    return {
      ...defaults,
      ...initialValues,
      service_prices: {
        ...defaults.service_prices,
        ...(initialValues?.service_prices || {}),
      },
      features: {
        ...defaults.features,
        ...(initialValues?.features || {}),
      },
    };
  });

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      price: Number(form.price),
      currency: form.currency.toUpperCase(),
      per_employee_price: Number(form.per_employee_price),
      included_employees: Number(form.included_employees),
      max_employees: Number(form.max_employees),
      max_admins: Number(form.max_admins),
      trial_days: Number(form.trial_days),
      service_prices: Object.fromEntries(
        Object.entries(form.service_prices).map(([k, v]) => [k, Number(v)])
      ),
    });
  };

  return (
    <form id="plan-form" onSubmit={submit} className="space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Input
          placeholder="Name"
          value={form.name}
          onChange={(e) => set("name", e.target.value)}
          required
        />
        <Input
          placeholder="Code"
          value={form.code}
          onChange={(e) => set("code", e.target.value.toLowerCase())}
          disabled={Boolean(initialValues)}
          required
        />
        <label className="flex items-center gap-2 text-sm sm:col-span-2">
          <input
            type="checkbox"
            checked={form.per_user_pricing}
            onChange={(e) => set("per_user_pricing", e.target.checked)}
          />
          Charge per active employee
        </label>
        {form.per_user_pricing && (
          <>
            <Input
              type="number"
              placeholder="Price per additional employee"
              value={form.per_employee_price}
              onChange={(e) => set("per_employee_price", e.target.value)}
              required
            />
            <Input
              type="number"
              placeholder="Included employees"
              value={form.included_employees}
              onChange={(e) => set("included_employees", e.target.value)}
            />
          </>
        )}
        <Input
          type="number"
          placeholder="Base price (₹, usually 0)"
          value={form.price}
          onChange={(e) => set("price", e.target.value)}
        />
        <Input
          placeholder="Currency code"
          value={form.currency}
          onChange={(e) => set("currency", e.target.value)}
          minLength={3}
          maxLength={3}
          required
        />
        <select
          className="rounded border p-2"
          value={form.interval}
          onChange={(e) => set("interval", e.target.value)}
        >
          <option value="monthly">Monthly</option>
          <option value="quarterly">Quarterly</option>
          <option value="yearly">Yearly</option>
        </select>
        <Input
          type="number"
          placeholder="Max employees"
          value={form.max_employees}
          onChange={(e) => set("max_employees", e.target.value)}
        />
        <Input
          type="number"
          placeholder="Max admins"
          value={form.max_admins}
          onChange={(e) => set("max_admins", e.target.value)}
        />
        <Input
          type="number"
          min="0"
          max="365"
          placeholder="Trial days"
          value={form.trial_days}
          onChange={(e) => set("trial_days", e.target.value)}
        />
        <Input
          className="sm:col-span-2"
          placeholder="Description"
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
        />
      </div>

      <div className="border-t pt-3">
        <div className="mb-2 text-sm font-medium">Add-on service prices (₹)</div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {Object.keys(form.service_prices).map((k) => (
            <label key={k} className="flex min-w-0 items-center gap-2 text-sm capitalize">
              <span className="w-20 shrink-0">{k}</span>
              <Input
                type="number"
                value={form.service_prices[k]}
                onChange={(e) =>
                  set("service_prices", {
                    ...form.service_prices,
                    [k]: e.target.value,
                  })
                }
              />
            </label>
          ))}
        </div>
      </div>

      <div className="border-t pt-3">
        <div className="mb-2 text-sm font-medium">Features</div>
        <div className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
          {Object.keys(form.features).map((k) => (
            <label key={k} className="flex items-center gap-2 capitalize">
              <input
                type="checkbox"
                checked={form.features[k]}
                onChange={(e) =>
                  set("features", { ...form.features, [k]: e.target.checked })
                }
              />
              {k}
            </label>
          ))}
        </div>
      </div>
    </form>
  );
}

PlanForm.propTypes = {
  initialValues: PropTypes.object,
  onSubmit: PropTypes.func.isRequired,
};
