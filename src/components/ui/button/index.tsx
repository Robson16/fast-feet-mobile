import {
  ActivityIndicator,
  Pressable,
  PressableProps,
  Text,
} from "react-native";

import { colors } from "@/constants/theme";

import { styles } from "./styles";

/**
 * Properties accepted by the application button.
 */
export interface ButtonProps extends Omit<PressableProps, "children"> {
  title: string;
  isLoading?: boolean;
}

/**
 * Renders an accessible button with loading and disabled states.
 */
export function Button({
  title,
  isLoading = false,
  disabled,
  style,
  ...rest
}: ButtonProps) {
  const isInactive = disabled || isLoading;

  return (
    <Pressable
      disabled={isInactive}
      accessibilityRole="button"
      accessibilityState={{ disabled: isInactive, busy: isLoading }}
      style={(state) => [
        styles.container,
        state.pressed && !isInactive && styles.containerPressed,
        isInactive && styles.containerDisabled,
        typeof style === "function" ? style(state) : style,
      ]}
      {...rest}
    >
      {isLoading ? (
        <ActivityIndicator size="small" color={colors.text.title} />
      ) : (
        <Text style={styles.title}>{title}</Text>
      )}
    </Pressable>
  );
}
