import { StyleSheet } from "react-native";

import { colors, fonts } from "@/constants/theme";

export const styles = StyleSheet.create({
  container: {
    height: 56,
    backgroundColor: colors.brand.accent,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  containerPressed: {
    opacity: 0.88,
  },
  containerDisabled: {
    backgroundColor: colors.brand.accentMuted,
  },
  title: {
    fontFamily: fonts.body.semiBold,
    fontSize: 15,
    color: colors.text.title,
  },
});
