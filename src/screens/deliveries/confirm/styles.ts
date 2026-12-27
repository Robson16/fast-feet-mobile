import { StyleSheet } from "react-native";

import { colors, fonts } from "@/constants/theme";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background.screen,
  },
  header: {
    backgroundColor: colors.brand.primary,
    paddingHorizontal: 24,
    paddingBottom: 72,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backButton: {
    width: 32,
    height: 32,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  headerTitle: {
    fontFamily: fonts.heading.bold,
    fontSize: 22,
    color: colors.text.inverse,
  },
  headerSpacer: {
    width: 32,
  },
  content: {
    flex: 1,
    marginTop: -52,
    paddingHorizontal: 24,
    gap: 16,
  },
  previewContainer: {
    flex: 1,
    borderRadius: 4,
    overflow: "hidden",
    backgroundColor: "#1B1633",
  },
  media: {
    flex: 1,
  },
  shutterButton: {
    position: "absolute",
    bottom: 20,
    alignSelf: "center",
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "rgba(27, 22, 51, 0.55)",
    alignItems: "center",
    justifyContent: "center",
  },
  helperText: {
    fontFamily: fonts.body.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.text.body,
    textAlign: "center",
    paddingHorizontal: 24,
  },
  permissionContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    gap: 12,
  },
  permissionTitle: {
    fontFamily: fonts.heading.bold,
    fontSize: 18,
    color: colors.text.inverse,
    textAlign: "center",
  },
  permissionDescription: {
    fontFamily: fonts.body.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.text.inverse,
    opacity: 0.85,
    textAlign: "center",
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },
});
