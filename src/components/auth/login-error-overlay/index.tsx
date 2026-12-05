import { X } from "lucide-react-native";
import { useEffect } from "react";
import { Modal, Pressable, Text, View } from "react-native";

import { colors } from "@/constants/theme";

import { styles } from "./styles";

/**
 * Properties accepted by the login error overlay.
 */
interface LoginErrorOverlayProps {
  visible: boolean;
  message?: string;
  durationMs?: number;
  onDismiss: () => void;
}

/**
 * Displays an automatically dismissing login error modal.
 */
export function LoginErrorOverlay({
  visible,
  message = "Senha ou CPF\nincorretos.",
  durationMs = 2000,
  onDismiss,
}: LoginErrorOverlayProps) {
  useEffect(() => {
    if (!visible) {
      return;
    }

    const timer = setTimeout(() => {
      onDismiss();
    }, durationMs);

    return () => clearTimeout(timer);
  }, [visible, durationMs, onDismiss]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onDismiss}
    >
      <Pressable style={styles.backdrop} onPress={onDismiss}>
        <View style={styles.content}>
          <View style={styles.iconCircle}>
            <X size={28} color={colors.text.dark} strokeWidth={3} />
          </View>
          <Text style={styles.message}>{message}</Text>
        </View>
      </Pressable>
    </Modal>
  );
}
