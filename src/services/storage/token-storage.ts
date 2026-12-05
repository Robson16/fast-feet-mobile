/**
 * Authentication data persistence.
 *
 * Stores authentication data in Expo SecureStore on native platforms and in
 * web storage on web. Access tokens use sessionStorage, while the remembered
 * CPF uses localStorage.
 */

import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

const ACCESS_TOKEN_KEY = "fastfeet.access_token";
const REMEMBERED_CPF_KEY = "fastfeet.remembered_cpf";

/**
 * Retrieves the stored access token.
 *
 * Returns null when no token is stored or when running in an environment
 * where sessionStorage is unavailable.
 */
export async function getAccessToken(): Promise<string | null> {
  if (Platform.OS === "web") {
    return typeof window !== "undefined"
      ? window.sessionStorage.getItem(ACCESS_TOKEN_KEY)
      : null;
  }

  return SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
}

/**
 * Persists an access token.
 *
 * Uses sessionStorage on web and secure platform storage on native platforms.
 */
export async function saveAccessToken(token: string): Promise<void> {
  if (Platform.OS === "web") {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(ACCESS_TOKEN_KEY, token);
    }
    return;
  }

  await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, token);
}

/**
 * Removes the stored access token.
 *
 * Clears sessionStorage on web and deletes the secure-store entry on native
 * platforms.
 */
export async function removeAccessToken(): Promise<void> {
  if (Platform.OS === "web") {
    if (typeof window !== "undefined") {
      window.sessionStorage.removeItem(ACCESS_TOKEN_KEY);
    }
    return;
  }

  await SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY);
}

/**
 * Retrieves the remembered CPF digits.
 *
 * Returns null when no CPF is stored or when running in an environment where
 * web storage is unavailable.
 */
export async function getRememberedCpf(): Promise<string | null> {
  if (Platform.OS === "web") {
    return typeof window !== "undefined"
      ? window.localStorage.getItem(REMEMBERED_CPF_KEY)
      : null;
  }

  return SecureStore.getItemAsync(REMEMBERED_CPF_KEY);
}

/**
 * Persists the remembered CPF digits.
 *
 * Uses localStorage on web and secure platform storage on native platforms.
 */
export async function saveRememberedCpf(cpfDigits: string): Promise<void> {
  if (Platform.OS === "web") {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(REMEMBERED_CPF_KEY, cpfDigits);
    }
    return;
  }

  await SecureStore.setItemAsync(REMEMBERED_CPF_KEY, cpfDigits);
}

/**
 * Removes the remembered CPF digits.
 *
 * Clears localStorage on web and deletes the secure-store entry on native
 * platforms.
 */
export async function removeRememberedCpf(): Promise<void> {
  if (Platform.OS === "web") {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(REMEMBERED_CPF_KEY);
    }
    return;
  }

  await SecureStore.deleteItemAsync(REMEMBERED_CPF_KEY);
}
