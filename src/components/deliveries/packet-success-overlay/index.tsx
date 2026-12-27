import { Check, Package } from "lucide-react-native";
import { useEffect } from "react";
import { Modal, Pressable, Text, View } from "react-native";

import { colors } from "@/constants/theme";

import { styles } from "./styles";

interface PacketSuccessOverlayProps {
  visible: boolean;
  title?: string;
  subtitle?: string;
  durationMs?: number;
  onDismiss: () => void;
}

export function PacketSuccessOverlay({
  visible,
  title = "Pacote retirado.",
  subtitle = "Só falta entregar!",
  durationMs = 2000,
  onDismiss,
}: PacketSuccessOverlayProps) {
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
        <View style={styles.iconWrapper}>
          <Package color={colors.brand.accent} size={54} strokeWidth={1.8} />
          <View style={styles.checkBadge}>
            <Check color={colors.text.dark} size={14} strokeWidth={3} />
          </View>
        </View>

        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </Pressable>
    </Modal>
  );
}
