export const configuracionEntorno = {
  apiUrl: process.env.API_URL_BACKEND || "http://localhost:8080",
  apiKey: process.env.API_KEY_BACKEND || "",
} as const;
