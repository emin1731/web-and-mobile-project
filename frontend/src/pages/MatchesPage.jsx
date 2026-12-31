import { useActiveUser } from "../hooks/useActiveUser";
import { useAllPages } from "../hooks/useAllPages";
import { useApi } from "../hooks/useApi";
import { findMatches } from "../matching/findMatches";

// Shows who the active user can swap skills with (SS03, SS04).
// Matches are worked out on every render from the loaded data, not kept in state (T17).
export function MatchesPage() {
  const { activeUserId } = useActiveUser();
  // Fresh profiles, so skill changes made on the profile page show up here.
  const users = useAllPages("/users");
  // /skills is not paginated: it returns every skill in one response.
  const skills = useApi("/skills");

  const error = users.error ?? skills.error;
  if (error) return <p role="alert">Error: {error.message}</p>;
  if (users.loading || skills.loading) return <p>Loading matches...</p>;

  const activeUser = users.data.find((user) => user.id === activeUserId);
  if (!activeUser) {
    return <p role="alert">The selected account was not found.</p>;
  }

  const skillNames = new Map(
    skills.data.map((skill) => [skill.id, skill.name]),
  );
  const { reciprocal, oneWay } = findMatches(activeUser, users.data);
  // A one-way match has skills in only one of the two lists.
  const canTeachYou = oneWay.filter((match) => match.theyOffer.length > 0);
  const wantFromYou = oneWay.filter((match) => match.theyWant.length > 0);

  return (
    <>
      <h1>Skill matches</h1>
      {reciprocal.length === 0 && oneWay.length === 0 && (
        <p>
          No matches yet. Add skills you offer and skills you want to learn to
          your profile.
        </p>
      )}
      <MatchList
        title="Reciprocal matches"
        description="You can teach each other."
        matches={reciprocal}
        skillNames={skillNames}
      />
      <MatchList
        title="Can teach you"
        description="They offer a skill you want to learn."
        matches={canTeachYou}
        skillNames={skillNames}
      />
      <MatchList
        title="Want to learn from you"
        description="They want a skill you offer."
        matches={wantFromYou}
        skillNames={skillNames}
      />
    </>
  );
}

function MatchList({ title, description, matches, skillNames }) {
  // Falls back to the ID if a skill is missing from the catalogue.
  const names = (ids) => ids.map((id) => skillNames.get(id) ?? id).join(", ");

  return (
    <section>
      <h2>
        {title} ({matches.length})
      </h2>
      <p>{description}</p>
      {matches.length === 0 ? (
        <p>None.</p>
      ) : (
        <ul>
          {matches.map(({ user, theyOffer, theyWant }) => (
            <li key={user.id}>
              <strong>{user.name}</strong>
              {user.location && <> ({user.location})</>}
              {theyOffer.length > 0 && (
                <div>Can teach you: {names(theyOffer)}</div>
              )}
              {theyWant.length > 0 && (
                <div>Wants to learn from you: {names(theyWant)}</div>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
