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
  actionsRow: {
    position: "absolute",
    bottom: 20,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 24,
  },
  actionSpacer: {
    width: 48,
    height: 48,
  },
  shutterButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "rgba(27, 22, 51, 0.55)",
    alignItems: "center",
    justifyContent: "center",
  },
  galleryButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(27, 22, 51, 0.55)",
    alignItems: "center",
    justifyContent: "center",
  },
  galleryButtonDisabled: {
    opacity: 0.5,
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
  galleryPermissionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.4)",
  },
  galleryPermissionButtonText: {
    fontFamily: fonts.body.semiBold,
    fontSize: 14,
    color: colors.text.inverse,
  },
  helperText: {
    fontFamily: fonts.body.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.text.body,
    textAlign: "center",
    paddingHorizontal: 24,
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },
});
