import { User } from "lucide-react-native";

import { FormInput, FormInputProps } from "@/components/form/form-input";
import { maskCpf } from "@/utils/mask-cpf";

/**
 * Properties accepted by the CPF input.
 */
export type CpfInputProps = Omit<
  FormInputProps,
  "icon" | "keyboardType" | "maxLength" | "rightElement"
>;

/**
 * Renders a masked CPF input using the shared form input styles.
 */
export function CpfInput({
  placeholder = "CPF",
  onChangeText,
  ...rest
}: CpfInputProps) {
  /**
   * Normalizes and masks CPF text before forwarding it to the form.
   */
  function handleChangeText(rawText: string) {
    onChangeText?.(maskCpf(rawText));
  }

  return (
    <FormInput
      icon={User}
      placeholder={placeholder}
      keyboardType="number-pad"
      maxLength={14}
      autoCorrect={false}
      onChangeText={handleChangeText}
      {...rest}
    />
  );
}
