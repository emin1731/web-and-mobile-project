import { apiRequest } from "./request";

// The backend's maximum page size.
const PAGE_SIZE = 100;

// Loads every page of a list and returns all items in one array.
// Use it when you need the full list, for example for matching or statistics.

// Example usage:
// const users = await fetchAllPages("/users");
// const requests = await fetchAllPages("/transactions?role=consumer", { userId: "usr-001" });

export async function fetchAllPages(path, { userId, signal } = {}) {
  const separator = path.includes("?") ? "&" : "?";
  const items = [];
  let page = 1;
  let hasNextPage = true;

  while (hasNextPage) {
    const { data, pagination } = await apiRequest(
      `${path}${separator}page=${page}&limit=${PAGE_SIZE}`,
      { userId, signal },
    );
    items.push(...data);
    hasNextPage = pagination.hasNextPage;
    page += 1;
  }

  return items;
}
