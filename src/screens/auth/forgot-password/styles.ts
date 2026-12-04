import { StyleSheet } from "react-native";

import { colors, fonts } from "@/constants/theme";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.brand.primary,
  },
  container: {
    flex: 1,
    paddingHorizontal: 32,
    paddingBottom: 32,
    justifyContent: "space-between",
  },
  heroSection: {
    marginTop: 56,
  },
  heroTitleAccent: {
    fontFamily: fonts.heading.boldItalic,
    fontSize: 44,
    lineHeight: 48,
    color: colors.brand.accent,
  },
  heroTitle: {
    fontFamily: fonts.heading.boldItalic,
    fontSize: 44,
    lineHeight: 48,
    color: colors.text.inverse,
  },
  description: {
    fontFamily: fonts.body.regular,
    fontSize: 15,
    lineHeight: 24,
    color: colors.text.muted,
    marginTop: 20,
  },
  addressSection: {
    marginTop: 44,
  },
  addressLabel: {
    fontFamily: fonts.body.bold,
    fontSize: 11,
    letterSpacing: 1,
    color: colors.text.inverse,
    marginBottom: 12,
  },
  addressText: {
    fontFamily: fonts.body.regular,
    fontSize: 15,
    lineHeight: 24,
    color: colors.text.muted,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
  },
  backButtonText: {
    fontFamily: fonts.body.medium,
    fontSize: 15,
    color: colors.text.inverse,
  },
});
