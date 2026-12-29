import { useCallback, useEffect, useState } from "react";
import { apiRequest } from "../api/request";

// Loads data with a GET request and refetches when path or userId changes.
// We call reload() to fetch again after a change, for example after saving a form.

// Example usage
// const { data, pagination, loading, error, reload } = useApi("/listings?page=2");
// const { data: me } = useApi("/users/me", { userId: "usr-001" });

export function useApi(path, { userId } = {}) {
  const [reloadCount, setReloadCount] = useState(0);
  // key records which request the stored result belongs to.
  const [result, setResult] = useState({
    key: null,
    data: null,
    pagination: null,
    error: null,
  });

  const key = `${path}-${userId}-${reloadCount}`;

  useEffect(() => {
    const requestKey = `${path}-${userId}-${reloadCount}`;
    // Cancels this request if path or userId changes before it finishes,
    // so an old response never replaces newer data.
    const controller = new AbortController();

    apiRequest(path, { userId, signal: controller.signal })
      .then(({ data, pagination }) => {
        setResult({
          key: requestKey,
          data,
          pagination: pagination ?? null,
          error: null,
        });
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          setResult((previous) => ({ ...previous, key: requestKey, error }));
        }
      });

    return () => controller.abort();
  }, [path, userId, reloadCount]);

  const reload = useCallback(() => setReloadCount((count) => count + 1), []);

  return {
    data: result.data,
    pagination: result.pagination,
    loading: result.key !== key,
    error: result.key === key ? result.error : null,
    reload,
  };
}
