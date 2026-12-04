import { User } from "lucide-react-native";

import { FormInput, FormInputProps } from "@/components/form/form-input";
import { maskCpf } from "@/utils/mask-cpf";

export type CpfInputProps = Omit<
  FormInputProps,
  "icon" | "keyboardType" | "maxLength" | "rightElement"
>;

export function CpfInput({
  placeholder = "CPF",
  onChangeText,
  ...rest
}: CpfInputProps) {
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
