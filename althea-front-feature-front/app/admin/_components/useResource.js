"use client";

import { useCallback, useEffect, useState } from "react";

export default function useResource(loader, { transform } = {}) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await loader();
      const next = typeof transform === "function" ? transform(data) : data;
      setRows(Array.isArray(next) ? next : next ? [next] : []);
    } catch (err) {
      setError(err);
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [loader, transform]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const run = useCallback(
    async (action) => {
      setError(null);
      try {
        await action();
        await refresh();
        return true;
      } catch (err) {
        setError(err);
        return false;
      }
    },
    [refresh]
  );

  return { rows, setRows, loading, error, setError, refresh, run };
}
