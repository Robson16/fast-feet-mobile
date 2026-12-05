import { LucideIcon } from "lucide-react-native";
import { ReactNode, useState } from "react";
import { TextInput, TextInputProps, View } from "react-native";

import { colors } from "@/constants/theme";

import { styles } from "./styles";

/**
 * Properties accepted by the shared form input.
 */
export interface FormInputProps extends TextInputProps {
  icon: LucideIcon;
  rightElement?: ReactNode;
  hasError?: boolean;
}

/**
 * Renders a text input with an icon, divider, focus state, and error state.
 */
export function FormInput({
  icon: Icon,
  rightElement,
  hasError = false,
  value = "",
  onFocus,
  onBlur,
  style,
  ...rest
}: FormInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  const isHighlighted = isFocused || value.length > 0;
  const iconColor = hasError
    ? colors.status.danger
    : isHighlighted
      ? colors.brand.primary
      : colors.brand.accent;

  return (
    <View
      style={[
        styles.container,
        isFocused && styles.containerFocused,
        hasError && styles.containerError,
      ]}
    >
      <Icon size={20} color={iconColor} />

      <View style={styles.divider} />

      <TextInput
        value={value}
        placeholderTextColor={colors.text.muted}
        onFocus={(event) => {
          setIsFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setIsFocused(false);
          onBlur?.(event);
        }}
        style={[styles.input, style]}
        {...rest}
      />

      {rightElement}
    </View>
  );
}
