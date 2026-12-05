/**
 * Initial application route.
 *
 * Displays the animated splash screen and redirects to login when it finishes.
 */

import { useRouter } from "expo-router";

import { AnimatedSplash } from "@/components/animated-splash";
import { useAuth } from "@/contexts/auth-context";

/**
 * Starts the splash flow and redirects to the login route afterward.
 */
export default function IndexScreen() {
  const router = useRouter();
  const { isAuthenticated, isLoadingSession } = useAuth();

  return (
    <AnimatedSplash
      isReady={!isLoadingSession}
      onFinish={() => {
        router.replace(isAuthenticated ? "/(app)" : "/login");
      }}
    />
  );
}
