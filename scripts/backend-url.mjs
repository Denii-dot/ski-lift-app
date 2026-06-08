export const backendUrl =
  process.env.BACKEND_URL?.replace(/\/$/, "") ?? "http://localhost:8000";

export const healthUrl = `${backendUrl}/api/health`;
