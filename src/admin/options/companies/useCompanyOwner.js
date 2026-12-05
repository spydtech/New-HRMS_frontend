import { useCallback, useEffect, useState } from "react";
import { platformAPI } from "../../../services/api";

export function useCompanyOwner(companyId) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    if (!companyId) return;
    setLoading(true);
    setError(null);
    try {
      const res = await platformAPI.getCompanyOwner(companyId);
      setData(res.data);
    } catch (e) {
      setError(
        e?.response?.data?.detail || e?.message || "Failed to load owner"
      );
    } finally {
      setLoading(false);
    }
  }, [companyId]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, loading, error, reload: load };
}