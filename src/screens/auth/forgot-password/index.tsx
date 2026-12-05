/**
 * Forgot-password screen.
 *
 * Informs the user how to recover account access through the distribution
 * center and provides a route back to login.
 */

import { useRouter } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AuthHeader } from "@/components/auth/auth-header";
import { colors } from "@/constants/theme";

import { styles } from "./styles";

/**
 * Renders account recovery instructions and the return-to-login action.
 */
export function ForgotPasswordScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View>
          <AuthHeader />

          <View style={styles.heroSection}>
            <Text style={styles.heroTitleAccent}>Esqueceu</Text>
            <Text style={styles.heroTitle}>sua senha?</Text>
          </View>

          <Text style={styles.description}>
            {
              "Por motivos de segurança,\npara recuperá-la, vá até a central\nda distribuidora Fastfeet."
            }
          </Text>

          <View style={styles.addressSection}>
            <Text style={styles.addressLabel}>ENDEREÇO</Text>
            <Text style={styles.addressText}>
              {"Rua Exemplo, 123\nCentro, Cidade Exemplo - SC\n89.000-000"}
            </Text>
          </View>
        </View>

        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
          hitSlop={8}
        >
          <ArrowLeft size={22} color={colors.brand.accent} />
          <Text style={styles.backButtonText}>Voltar para o login</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
