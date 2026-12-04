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
    marginTop: 40,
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
  subtitle: {
    fontFamily: fonts.body.regular,
    fontSize: 15,
    lineHeight: 24,
    color: colors.text.muted,
    marginTop: 16,
  },
  subtitleCompact: {
    marginTop: 24,
    marginBottom: 8,
  },
  formSection: {
    gap: 8,
  },
  errorHint: {
    fontFamily: fonts.body.medium,
    fontSize: 12,
    color: colors.brand.accent,
    marginTop: 2,
    marginBottom: 4,
  },
  optionsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 12,
    marginBottom: 20,
  },
  rememberMeButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    backgroundColor: colors.background.card,
    alignItems: "center",
    justifyContent: "center",
  },
  optionText: {
    fontFamily: fonts.body.regular,
    fontSize: 13,
    color: colors.text.muted,
  },
});
