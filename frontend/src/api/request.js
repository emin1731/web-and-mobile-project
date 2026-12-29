import { API_URL } from "./config";

// Error thrown for every failed request. Pages can show error.message directly.
// status is 0 when the server could not be reached.
export class ApiError extends Error {
  constructor(message, { status, code, details }) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

// Sends a request to the backend and returns the parsed body: { data } or { data, pagination }.
// Pass userId for protected routes; it is sent as the X-User-Id header.

// Example usage:
// const { data, pagination } = await apiRequest("/users", { method: "GET", userId: "123" });
// const { data } = await apiRequest("/users/123", { method: "PATCH", body: { name: "New Name" }, userId: "123" });

export async function apiRequest(
  path,
  { method = "GET", body, userId, signal } = {},
) {
  const headers = {};
  if (userId) headers["X-User-Id"] = userId;
  if (body !== undefined) headers["Content-Type"] = "application/json";

  let response;
  try {
    response = await fetch(API_URL + path, {
      method,
      headers,
      body: JSON.stringify(body),
      signal,
    });
  } catch (error) {
    // A cancelled request is rethrown as is, so the caller can ignore it.
    if (error.name === "AbortError") throw error;
    throw new ApiError(
      "Cannot reach the server. Check that the backend is running.",
      { status: 0, code: "NETWORK_ERROR" },
    );
  }

  const result = await response.json();

  // The backend sends errors as { error: { code, message, details } }.
  if (!response.ok) {
    const { code, message, details } = result.error;
    throw new ApiError(message, { status: response.status, code, details });
  }

  return result;
}
