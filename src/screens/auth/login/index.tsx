/**
 * Login screen.
 *
 * Provides the deliverer authentication form, remembers the CPF selected by
 * the user, handles keyboard layout changes, and reports login failures.
 */

import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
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
import { useAuth } from "@/contexts/auth-context";
import { getRememberedCpf } from "@/services/storage/token-storage";
import { maskCpf, unmaskCpf } from "@/utils/mask-cpf";

import { styles } from "./styles";

/**
 * Validation schema for the login form.
 */
const loginSchema = z.object({
  cpf: z
    .string()
    .refine((value) => unmaskCpf(value).length === 11, "Informe um CPF válido"),
  password: z.string().min(6, "A senha deve ter no mínimo 6 caracteres"),
});

/**
 * Values collected and validated by the login form.
 */
type LoginFormData = z.infer<typeof loginSchema>;

/**
 * Renders the authentication screen and submits credentials through AuthContext.
 */
export function LoginScreen() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [rememberMe, setRememberMe] = useState(false);
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      cpf: "",
      password: "",
    },
  });

  useEffect(() => {
    /**
     * Restores a previously remembered CPF and enables remember-me.
     */
    async function loadRememberedCpf() {
      const savedCpf = await getRememberedCpf();

      if (savedCpf) {
        setValue("cpf", maskCpf(savedCpf));
        setRememberMe(true);
      }
    }

    loadRememberedCpf();
  }, [setValue]);

  useEffect(() => {
    /**
     * Tracks whether the on-screen keyboard is open to adapt the layout.
     */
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

  /**
   * Dismisses the keyboard and submits the sign-in credentials.
   *
   * Displays a connection error for network failures and invalid credentials
   * feedback for API authentication failures.
   */
  async function handleSignIn(data: LoginFormData) {
    Keyboard.dismiss();

    try {
      await signIn({
        cpf: data.cpf,
        password: data.password,
        rememberMe,
      });
    } catch (error) {
      if (isAxiosError(error) && !error.response) {
        setErrorMessage("Não foi possível\nconectar ao servidor.");
        return;
      }

      setErrorMessage("Senha ou CPF\nincorretos.");
    }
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
                onSubmitEditing={() => handleSubmit(handleSignIn)()}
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
            onPress={() => handleSubmit(handleSignIn)()}
          />
        </View>
      </KeyboardAvoidingView>

      <LoginErrorOverlay
        visible={Boolean(errorMessage)}
        message={errorMessage ?? undefined}
        onDismiss={() => setErrorMessage(null)}
      />
    </SafeAreaView>
  );
}
