import { StyleSheet } from "react-native";

import { colors, fonts } from "@/constants/theme";

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.background.card,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    padding: 16,
    gap: 12,
  },
  title: {
    fontFamily: fonts.heading.bold,
    fontSize: 18,
    color: colors.text.title,
  },
  stateContainer: {
    minHeight: 160,
    borderRadius: 4,
    backgroundColor: colors.background.screen,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    gap: 10,
  },
  stateText: {
    fontFamily: fonts.body.regular,
    fontSize: 13,
    lineHeight: 18,
    color: colors.text.body,
    textAlign: "center",
  },
  retryButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.brand.primary,
  },
  retryButtonPressed: {
    opacity: 0.75,
  },
  retryButtonDisabled: {
    opacity: 0.5,
  },
  retryText: {
    fontFamily: fonts.body.semiBold,
    fontSize: 13,
    color: colors.brand.primary,
  },
  imageWrapper: {
    gap: 8,
  },
  image: {
    width: "100%",
    height: 240,
    borderRadius: 4,
    backgroundColor: colors.background.screen,
  },
  hint: {
    fontFamily: fonts.body.regular,
    fontSize: 12,
    color: colors.text.body,
  },
});
