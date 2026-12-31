import { AccountSwitcher } from "./components/AccountSwitcher";
import { useActiveUser } from "./hooks/useActiveUser";
import { MatchesPage } from "./pages/MatchesPage";

// Temporary layout that shows the matches page (EM-4). MU-1 replaces it with routing.
function App() {
  const { activeUserId } = useActiveUser();

  return (
    <>
      <AccountSwitcher />
      {/* The key remounts the page on every account switch, so half-filled
          forms from the previous account are cleared. MU-1: keep this key
          on the element around the router outlet. */}
      <main key={activeUserId}>
        <MatchesPage />
      </main>
    </>
  );
}

export default App;
