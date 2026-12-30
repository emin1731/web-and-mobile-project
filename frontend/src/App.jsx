import { AccountSwitcher } from "./components/AccountSwitcher";
import { useActiveUser } from "./hooks/useActiveUser";
import { useApi } from "./hooks/useApi";

// Temporary page that checks the active user (EM-3). MU-1 replaces it with routing.
function App() {
  const { activeUserId } = useActiveUser();
  // Reloads on every account switch, because activeUserId is passed as userId.
  const { data: me, loading, error } = useApi("/users/me", {
    userId: activeUserId,
  });

  return (
    <>
      <AccountSwitcher />
      {/* The key remounts the page on every account switch, so half-filled
          forms from the previous account are cleared. MU-1: keep this key
          on the element around the router outlet. */}
      <main key={activeUserId}>
        {loading && <p>Loading...</p>}
        {error && <p role="alert">Error: {error.message}</p>}
        {!loading && me && (
          <p>
            The backend sees you as {me.name} ({me.id}).
          </p>
        )}
      </main>
    </>
  );
}

export default App;
