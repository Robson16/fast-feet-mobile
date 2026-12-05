import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/ui/button";
import { colors, fonts } from "@/constants/theme";
import { useAuth } from "@/contexts/auth-context";

export default function AuthenticatedHomeScreen() {
  const { user, signOut } = useAuth();

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.background.screen,
        padding: 32,
        justifyContent: "space-between",
      }}
    >
      <View style={{ gap: 8 }}>
        <Text
          style={{
            fontFamily: fonts.heading.bold,
            fontSize: 28,
            color: colors.text.title,
          }}
        >
          Olá, {user?.name ?? "Entregador"}
        </Text>
        <Text
          style={{
            fontFamily: fonts.body.regular,
            fontSize: 15,
            color: colors.text.body,
          }}
        >
          Perfil autenticado: {user?.role}
        </Text>
      </View>

      <Button title="Sair" onPress={signOut} />
    </SafeAreaView>
  );
}
