import { createContext } from "react";

// Holds the selected account for the whole app. ActiveUserProvider fills it.
// It is null outside the provider, so useActiveUser() can report the mistake.
export const ActiveUserContext = createContext(null);
