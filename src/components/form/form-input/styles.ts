import { StyleSheet } from "react-native";

import { colors, fonts } from "@/constants/theme";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    height: 56,
    backgroundColor: colors.background.card,
    borderRadius: 6,
    paddingHorizontal: 16,
    borderWidth: 2,
    borderColor: "transparent",
  },
  containerFocused: {
    borderColor: colors.brand.accent,
  },
  containerError: {
    borderColor: colors.status.danger,
  },
  divider: {
    width: 1,
    height: 24,
    backgroundColor: colors.border.subtle,
    marginHorizontal: 14,
  },
  input: {
    flex: 1,
    fontFamily: fonts.body.regular,
    fontSize: 15,
    color: colors.text.title,
  },
});
