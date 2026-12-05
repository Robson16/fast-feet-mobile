/**
 * HTTP API client.
 *
 * Configures the shared Axios instance used by the application. Request
 * interceptors attach authentication and idempotency headers, while response
 * interceptors clear expired sessions and notify the application after 401
 * responses.
 */

import { AxiosError, create, InternalAxiosRequestConfig } from "axios";
import * as Crypto from "expo-crypto";

import { env } from "@/config/env";
import {
  getAccessToken,
  removeAccessToken,
} from "@/services/storage/token-storage";

const PACKET_TRANSITION_PATH_REGEX =
  /^\/packets\/[^/]+\/(withdrawal|delivered|returned|awaiting-withdrawal)$/;

type UnauthorizedHandler = () => void | Promise<void>;

let onUnauthorizedHandler: UnauthorizedHandler | null = null;

/**
 * Registers the handler invoked after an unauthorized API response.
 *
 * Passing null removes the previously registered handler.
 */
export function setUnauthorizedHandler(
  handler: UnauthorizedHandler | null,
): void {
  onUnauthorizedHandler = handler;
}

/**
 * Creates a unique key for operations that must not be executed twice.
 *
 * The generated UUID is sent to the API as an Idempotency-Key header.
 */
export function createIdempotencyKey(): string {
  return Crypto.randomUUID();
}

/**
 * Determines whether a request represents a packet state transition.
 *
 * Packet transition requests require an Idempotency-Key header.
 */
function isPacketTransitionRequest(
  config: InternalAxiosRequestConfig,
): boolean {
  const method = config.method?.toUpperCase();
  if (method !== "POST" || !config.url) {
    return false;
  }

  const normalizedPath = config.url.split("?")[0];
  return PACKET_TRANSITION_PATH_REGEX.test(normalizedPath);
}

export const api = create({
  baseURL: env.apiUrl,
  timeout: 15000,
});

api.interceptors.request.use(async (config) => {
  const token = await getAccessToken();

  if (token) {
    config.headers.set("Authorization", `Bearer ${token}`);
  }

  if (
    isPacketTransitionRequest(config) &&
    !config.headers.has("Idempotency-Key")
  ) {
    config.headers.set("Idempotency-Key", createIdempotencyKey());
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const status = error.response?.status;
    const requestPath = error.config?.url?.split("?")[0];

    if (status === 401 && requestPath !== "/auth") {
      await removeAccessToken();

      if (onUnauthorizedHandler) {
        await onUnauthorizedHandler();
      }
    }

    return Promise.reject(error);
  },
);
