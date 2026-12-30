import { useContext } from "react";
import { ActiveUserContext } from "../context/ActiveUserContext";

// Returns the selected account and a function to change it.
// Pass activeUserId to useApi or fetchAllPages, so data reloads when the account changes.

// Example usage
// const { activeUserId } = useActiveUser();
// const { data: transactions } = useApi("/transactions?role=consumer", { userId: activeUserId });

export function useActiveUser() {
  const context = useContext(ActiveUserContext);
  if (context === null) {
    throw new Error("useActiveUser must be used inside ActiveUserProvider.");
  }
  return context;
}
