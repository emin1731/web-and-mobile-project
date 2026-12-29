// Base URL of the backend API. Override it with VITE_API_URL in frontend/.env.
export const API_URL =
  import.meta.env.VITE_API_URL ?? "http://127.0.0.1:3001/api";
