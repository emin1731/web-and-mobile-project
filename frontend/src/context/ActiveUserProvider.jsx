import { useEffect, useState } from "react";
import { fetchAllPages } from "../api/fetchAllPages";
import { ActiveUserContext } from "./ActiveUserContext";

const STORAGE_KEY = "skillswap.activeUserId";

// localStorage can throw, for example in a private window, so every access is guarded.
function readSavedId() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

// Loads all accounts and keeps the selected one, also after a refresh.
// Children render only after the accounts load, so pages always have an activeUserId.
export function ActiveUserProvider({ children }) {
  const [savedId, setSavedId] = useState(readSavedId);
  const [users, setUsers] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchAllPages("/users", { signal: controller.signal })
      .then(setUsers)
      .catch((error) => {
        if (error.name !== "AbortError") setError(error);
      });
    return () => controller.abort();
  }, []);

  function setActiveUserId(id) {
    setSavedId(id);
    try {
      localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // The choice then lasts only until the page is refreshed.
    }
  }

  if (error) return <p role="alert">Error: {error.message}</p>;
  if (users === null) return <p>Loading accounts...</p>;

  // A saved ID can be unknown, for example after the backend data is reset.
  // Then the first account is used until the user picks another.
  const activeUser =
    users.find((user) => user.id === savedId) ?? users[0] ?? null;

  return (
    <ActiveUserContext
      value={{
        users,
        activeUser,
        activeUserId: activeUser?.id ?? null,
        setActiveUserId,
      }}
    >
      {children}
    </ActiveUserContext>
  );
}
