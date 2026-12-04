import { StyleSheet } from "react-native";

import { colors, fonts } from "@/constants/theme";

export const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(20, 14, 48, 0.88)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  content: {
    alignItems: "center",
    gap: 16,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.status.danger,
    alignItems: "center",
    justifyContent: "center",
  },
  message: {
    fontFamily: fonts.body.semiBold,
    fontSize: 16,
    lineHeight: 24,
    color: colors.text.inverse,
    textAlign: "center",
  },
});
