// Finds skill matches between the active user and every other user, using skill IDs (SS03, SS04).
// For each other user:
// - theyOffer: skills they offer that the active user wants (they can teach the active user)
// - theyWant: skills they want that the active user offers (the active user can teach them)
// A match is reciprocal when both lists have skills, and one-way when only one of them has.

// Example usage
// const { reciprocal, oneWay } = findMatches(activeUser, users);
// reciprocal[0] → { user, theyOffer: ["skl-003"], theyWant: ["skl-001"] }

export function findMatches(activeUser, users) {
  const myOffered = activeUser.attributes.offeredSkillIds ?? [];
  const myDesired = activeUser.attributes.desiredSkillIds ?? [];
  const reciprocal = [];
  const oneWay = [];

  for (const user of users) {
    if (user.id === activeUser.id) continue;

    const theyOffer = (user.attributes.offeredSkillIds ?? []).filter((id) =>
      myDesired.includes(id),
    );
    const theyWant = (user.attributes.desiredSkillIds ?? []).filter((id) =>
      myOffered.includes(id),
    );

    if (theyOffer.length > 0 && theyWant.length > 0) {
      reciprocal.push({ user, theyOffer, theyWant });
    } else if (theyOffer.length > 0 || theyWant.length > 0) {
      oneWay.push({ user, theyOffer, theyWant });
    }
  }

  return { reciprocal, oneWay };
}
