export const config = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || "/",
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
  enableDevtools: import.meta.env.VITE_ENABLE_DEVTOOLS === "true",
} as const;
