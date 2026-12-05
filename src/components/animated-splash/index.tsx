/**
 * Animated application splash screen.
 *
 * Runs the entrance, pulse, and exit animations until the app becomes ready
 * and an optional completion callback is invoked.
 */

import { useEffect } from "react";
import { View } from "react-native";
import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

import LogoSymbol from "@/assets/images/logo-symbol.svg";

import { styles } from "./styles";

/**
 * Properties accepted by the animated splash screen.
 */
interface AnimatedSplashProps {
  isReady?: boolean;
  onFinish?: () => void;
}

/**
 * Animates the application logo and invokes onFinish after the exit sequence.
 */
export function AnimatedSplash({
  isReady = true,
  onFinish,
}: AnimatedSplashProps) {
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.8);

  useEffect(() => {
    opacity.value = withDelay(
      250,
      withTiming(1, { duration: 450, easing: Easing.out(Easing.cubic) }),
    );

    scale.value = withDelay(
      250,
      withSequence(
        withTiming(1, { duration: 450, easing: Easing.out(Easing.cubic) }),
        withRepeat(
          withSequence(
            withTiming(1.16, {
              duration: 750,
              easing: Easing.inOut(Easing.ease),
            }),
            withTiming(1, {
              duration: 750,
              easing: Easing.inOut(Easing.ease),
            }),
          ),
          -1,
          false,
        ),
      ),
    );
  }, [opacity, scale]);

  useEffect(() => {
    if (!isReady) {
      return;
    }

    const timer = setTimeout(() => {
      scale.value = withTiming(0.8, {
        duration: 350,
        easing: Easing.in(Easing.cubic),
      });
      opacity.value = withTiming(
        0,
        { duration: 350, easing: Easing.in(Easing.cubic) },
        (finished) => {
          if (finished && onFinish) {
            runOnJS(onFinish)();
          }
        },
      );
    }, 3400);

    return () => clearTimeout(timer);
  }, [isReady, onFinish, opacity, scale]);

  const animatedSymbolStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={animatedSymbolStyle}>
        <LogoSymbol width={84} height={84} />
      </Animated.View>
    </View>
  );
}
