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
  contentWrapper: {
    flex: 1,
    marginTop: -52,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    gap: 16,
  },
  card: {
    backgroundColor: colors.background.card,
    borderRadius: 4,
    padding: 24,
    gap: 20,
    shadowColor: "#1B1633",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  cardTitle: {
    fontFamily: fonts.heading.bold,
    fontSize: 22,
    color: colors.text.title,
  },
  infoGroup: {
    gap: 4,
  },
  infoLabel: {
    fontFamily: fonts.body.bold,
    fontSize: 10,
    letterSpacing: 0.5,
    color: colors.text.title,
    textTransform: "uppercase",
  },
  infoValue: {
    fontFamily: fonts.body.regular,
    fontSize: 15,
    lineHeight: 22,
    color: colors.text.body,
  },
  gridRow: {
    flexDirection: "row",
    gap: 16,
  },
  gridColumn: {
    flex: 1,
    gap: 4,
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 12,
    backgroundColor: colors.background.screen,
  },
  centerState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    gap: 8,
  },
  errorTitle: {
    fontFamily: fonts.heading.bold,
    fontSize: 20,
    color: colors.text.title,
    textAlign: "center",
  },
  errorSubtitle: {
    fontFamily: fonts.body.regular,
    fontSize: 14,
    color: colors.text.body,
    textAlign: "center",
  },
});
