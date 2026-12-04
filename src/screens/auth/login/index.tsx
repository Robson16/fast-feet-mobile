import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { Check } from "lucide-react-native";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { z } from "zod";

import { AuthHeader } from "@/components/auth/auth-header";
import { LoginErrorOverlay } from "@/components/auth/login-error-overlay";
import { CpfInput } from "@/components/form/cpf-input";
import { PasswordInput } from "@/components/form/password-input";
import { Button } from "@/components/ui/button";
import { colors } from "@/constants/theme";
import { unmaskCpf } from "@/utils/mask-cpf";

import { styles } from "./styles";

const loginSchema = z.object({
  cpf: z
    .string()
    .refine((value) => unmaskCpf(value).length === 11, "Informe um CPF válido"),
  password: z.string().min(6, "A senha deve ter no mínimo 6 caracteres"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export function LoginScreen() {
  const router = useRouter();
  const [rememberMe, setRememberMe] = useState(false);
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);
  const [showErrorOverlay, setShowErrorOverlay] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      cpf: "",
      password: "",
    },
  });

  useEffect(() => {
    const showSub = Keyboard.addListener("keyboardDidShow", () => {
      setIsKeyboardOpen(true);
    });
    const hideSub = Keyboard.addListener("keyboardDidHide", () => {
      setIsKeyboardOpen(false);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  async function handleSignIn(_data: LoginFormData) {
    Keyboard.dismiss();
    // Temporário para validar o feedback visual antes de conectar na API
    setShowErrorOverlay(true);
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View>
          <AuthHeader />

          {!isKeyboardOpen && (
            <View style={styles.heroSection}>
              <Text style={styles.heroTitleAccent}>Entregador,</Text>
              <Text style={styles.heroTitle}>
                {"você é nosso\nmaior valor"}
              </Text>
            </View>
          )}

          <Text
            style={[styles.subtitle, isKeyboardOpen && styles.subtitleCompact]}
          >
            {"Faça seu login para\ncomeçar suas entregas."}
          </Text>
        </View>

        <View style={styles.formSection}>
          <Controller
            control={control}
            name="cpf"
            render={({ field: { value, onChange, onBlur } }) => (
              <CpfInput
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                hasError={Boolean(errors.cpf)}
                returnKeyType="next"
              />
            )}
          />
          {errors.cpf && (
            <Text style={styles.errorHint}>{errors.cpf.message}</Text>
          )}

          <Controller
            control={control}
            name="password"
            render={({ field: { value, onChange, onBlur } }) => (
              <PasswordInput
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                hasError={Boolean(errors.password)}
                returnKeyType="go"
                onSubmitEditing={() => handleSubmit(handleSignIn)}
              />
            )}
          />
          {errors.password && (
            <Text style={styles.errorHint}>{errors.password.message}</Text>
          )}

          <View style={styles.optionsRow}>
            <Pressable
              style={styles.rememberMeButton}
              onPress={() => setRememberMe((prev) => !prev)}
              hitSlop={8}
            >
              <View style={styles.checkbox}>
                {rememberMe && (
                  <Check
                    size={14}
                    color={colors.brand.primary}
                    strokeWidth={3}
                  />
                )}
              </View>
              <Text style={styles.optionText}>Lembrar-me</Text>
            </Pressable>

            <Pressable
              onPress={() => router.push("/forgot-password")}
              hitSlop={8}
            >
              <Text style={styles.optionText}>Esqueci minha senha</Text>
            </Pressable>
          </View>

          <Button
            title="Entrar"
            isLoading={isSubmitting}
            onPress={() => handleSubmit(handleSignIn)}
          />
        </View>
      </KeyboardAvoidingView>

      <LoginErrorOverlay
        visible={showErrorOverlay}
        onDismiss={() => setShowErrorOverlay(false)}
      />
    </SafeAreaView>
  );
}
