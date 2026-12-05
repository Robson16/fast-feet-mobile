import { Eye, EyeOff, Lock } from "lucide-react-native";
import { useState } from "react";
import { Pressable } from "react-native";

import { FormInput, FormInputProps } from "@/components/form/form-input";
import { colors } from "@/constants/theme";

/**
 * Properties accepted by the password input.
 */
export type PasswordInputProps = Omit<
  FormInputProps,
  "icon" | "secureTextEntry" | "rightElement"
>;

/**
 * Renders a password input with focus feedback and visibility controls.
 */
export function PasswordInput({
  placeholder = "Senha",
  value = "",
  onFocus,
  onBlur,
  ...rest
}: PasswordInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const isHighlighted = isFocused || value.length > 0;

  return (
    <FormInput
      icon={Lock}
      value={value}
      placeholder={placeholder}
      secureTextEntry={!isVisible}
      autoCapitalize="none"
      autoCorrect={false}
      onFocus={(event) => {
        setIsFocused(true);
        onFocus?.(event);
      }}
      onBlur={(event) => {
        setIsFocused(false);
        onBlur?.(event);
      }}
      rightElement={
        <Pressable
          onPress={() => setIsVisible((prev) => !prev)}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={isVisible ? "Ocultar senha" : "Mostrar senha"}
        >
          {isVisible ? (
            <Eye size={20} color={colors.brand.primary} />
          ) : (
            <EyeOff
              size={20}
              color={isHighlighted ? colors.brand.primary : colors.text.muted}
            />
          )}
        </Pressable>
      }
      {...rest}
    />
  );
}
