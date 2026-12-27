import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { orgService } from "../../../../services/api";

export default function CatalogPicker({ type, onPick }) {
  const [items, setItems] = useState([]);
  useEffect(() => { orgService.getCatalog().then((data) => setItems(data[type] || [])).catch(() => setItems([])); }, [type]);
  return (
    <label className="block text-xs font-semibold text-slate-600">Suggested {type}
      <select className="mt-1 w-full rounded-lg border p-2 text-sm" defaultValue="" onChange={(e) => {
        const item = items.find((entry) => entry.code === e.target.value);
        if (item) onPick(item);
        e.target.value = "";
      }}>
        <option value="">Choose a template or enter custom values below</option>
        {items.map((item) => <option key={item.code} value={item.code}>{item.code} — {item.name || item.title}{item.level ? ` (Level ${item.level})` : ""}</option>)}
      </select>
    </label>
  );
}

CatalogPicker.propTypes = { type: PropTypes.string.isRequired, onPick: PropTypes.func.isRequired };
