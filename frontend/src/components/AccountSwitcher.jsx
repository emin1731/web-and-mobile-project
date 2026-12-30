import { useActiveUser } from "../hooks/useActiveUser";

// Lets the user pick which account the app acts as, and shows its roles.
// MU-1 places it in the navigation bar.
export function AccountSwitcher() {
  const { users, activeUser, activeUserId, setActiveUserId } = useActiveUser();

  return (
    <div>
      <label>
        Account{" "}
        <select
          value={activeUserId ?? ""}
          onChange={(event) => setActiveUserId(event.target.value)}
        >
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name}
            </option>
          ))}
        </select>
      </label>
      {activeUser && <span> Roles: {activeUser.roles.join(", ")}</span>}
    </div>
  );
}
