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

  iconWrapper: {
    width: 64,
    height: 64,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },

  checkBadge: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.status.success,
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    fontFamily: fonts.heading.bold,
    fontSize: 28,
    color: colors.text.inverse,
    textAlign: "center",
  },

  subtitle: {
    fontFamily: fonts.body.regular,
    fontSize: 14,
    color: colors.text.inverse,
    opacity: 0.85,
    textAlign: "center",
    marginTop: 6,
  },
});
