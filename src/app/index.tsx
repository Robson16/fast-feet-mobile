import { useRouter } from "expo-router";

import { AnimatedSplash } from "@/components/animated-splash";

export default function IndexScreen() {
  const router = useRouter();

  return <AnimatedSplash isReady onFinish={() => router.replace("/login")} />;
}
