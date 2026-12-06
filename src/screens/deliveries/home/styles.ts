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
    paddingBottom: 44,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  welcomeText: {
    fontFamily: fonts.body.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.text.inverse,
    opacity: 0.9,
  },
  userNameText: {
    fontFamily: fonts.body.medium,
    fontSize: 15,
    lineHeight: 21,
    color: colors.text.inverse,
  },
  logoutButton: {
    width: 32,
    height: 32,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  screenTitle: {
    fontFamily: fonts.heading.bold,
    fontSize: 32,
    color: colors.text.inverse,
  },
  locationBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  locationText: {
    fontFamily: fonts.body.regular,
    fontSize: 14,
    color: colors.text.inverse,
  },
  searchWrapper: {
    paddingHorizontal: 24,
    marginTop: -26,
    zIndex: 10,
  },
  searchBox: {
    height: 52,
    backgroundColor: colors.background.card,
    borderRadius: 4,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#1B1633",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    fontFamily: fonts.body.regular,
    fontSize: 14,
    color: colors.text.title,
    paddingRight: 10,
  },
  filterPillsRow: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 24,
    marginTop: 14,
  },
  filterPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: colors.background.card,
    borderWidth: 1,
    borderColor: colors.border.subtle,
  },
  filterPillActive: {
    backgroundColor: colors.brand.primary,
    borderColor: colors.brand.primary,
  },
  filterPillText: {
    fontFamily: fonts.body.medium,
    fontSize: 12,
    color: colors.text.body,
  },
  filterPillTextActive: {
    color: colors.text.inverse,
  },
  listContent: {
    paddingHorizontal: 24,
    paddingTop: 18,
    paddingBottom: 24,
    gap: 14,
  },
  sectionDivider: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginVertical: 4,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border.subtle,
  },
  dividerText: {
    fontFamily: fonts.body.regular,
    fontSize: 13,
    color: colors.text.muted,
  },
  centerState: {
    paddingVertical: 48,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  emptyTitle: {
    fontFamily: fonts.heading.bold,
    fontSize: 20,
    color: colors.text.title,
    textAlign: "center",
  },
  emptySubtitle: {
    fontFamily: fonts.body.regular,
    fontSize: 14,
    color: colors.text.body,
    textAlign: "center",
    lineHeight: 20,
  },
  bottomTabs: {
    flexDirection: "row",
    backgroundColor: colors.background.screen,
    borderTopWidth: 1,
    borderTopColor: colors.border.subtle,
  },
  tabButton: {
    flex: 1,
    height: 56,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F0EEF5",
    borderTopWidth: 3,
    borderTopColor: "transparent",
  },
  tabButtonActive: {
    backgroundColor: colors.background.card,
    borderTopColor: colors.brand.accent,
  },
  tabText: {
    fontFamily: fonts.body.medium,
    fontSize: 15,
    color: colors.text.body,
  },
  tabTextActive: {
    fontFamily: fonts.body.semiBold,
    color: colors.brand.primary,
  },
});
