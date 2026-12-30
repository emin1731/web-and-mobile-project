import { useEffect, useState } from "react";
import { fetchAllPages } from "../api/fetchAllPages";

// Loads every page of a list and refetches when path or userId changes.
// Use it instead of useApi when a page needs the full list, for example for matching.

// Example usage
// const { data: users, loading, error } = useAllPages("/users");

export function useAllPages(path, { userId } = {}) {
  // key records which request the stored result belongs to, as in useApi.
  const [result, setResult] = useState({ key: null, data: null, error: null });

  const key = `${path}-${userId}`;

  useEffect(() => {
    const requestKey = `${path}-${userId}`;
    const controller = new AbortController();

    fetchAllPages(path, { userId, signal: controller.signal })
      .then((data) => setResult({ key: requestKey, data, error: null }))
      .catch((error) => {
        if (error.name !== "AbortError") {
          setResult({ key: requestKey, data: null, error });
        }
      });

    return () => controller.abort();
  }, [path, userId]);

  return {
    data: result.data,
    loading: result.key !== key,
    error: result.key === key ? result.error : null,
  };
}
