/**
 * Public application environment configuration.
 *
 * Validates required environment variables and exposes normalized values to
 * the rest of the application.
 */

const rawApiUrl = process.env.EXPO_PUBLIC_API_URL?.trim();

if (!rawApiUrl) {
  throw new Error("The EXPO_PUBLIC_API_URL variable is not defined.");
}

export const env = {
  apiUrl: rawApiUrl.replace(/\/+$/, ""),
} as const;
