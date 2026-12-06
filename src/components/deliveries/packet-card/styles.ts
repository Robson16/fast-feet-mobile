import { StyleSheet } from "react-native";

import { colors, fonts } from "@/constants/theme";

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.background.card,
    borderRadius: 4,
    overflow: "hidden",
    shadowColor: "#1B1633",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  body: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 20,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 22,
  },
  titleGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flexShrink: 1,
  },
  title: {
    fontFamily: fonts.heading.bold,
    fontSize: 22,
    color: colors.text.title,
  },
  neighborhoodBadge: {
    backgroundColor: colors.background.screen,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    maxWidth: 130,
  },
  neighborhoodText: {
    fontFamily: fonts.body.medium,
    fontSize: 11,
    color: colors.text.body,
  },
  metaGroup: {
    alignItems: "flex-end",
    gap: 2,
  },
  dateText: {
    fontFamily: fonts.body.regular,
    fontSize: 11,
    color: colors.text.muted,
  },
  returnedBadge: {
    fontFamily: fonts.body.semiBold,
    fontSize: 10,
    color: colors.status.danger,
  },
  timelineSection: {
    gap: 8,
  },
  trackRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: colors.border.subtle,
    backgroundColor: colors.background.card,
  },
  dotCompleted: {
    borderColor: colors.status.success,
    backgroundColor: colors.status.success,
  },
  dotCurrent: {
    borderColor: colors.status.success,
    backgroundColor: colors.background.card,
  },
  line: {
    flex: 1,
    height: 2,
    backgroundColor: colors.border.subtle,
  },
  lineActive: {
    backgroundColor: colors.status.success,
  },
  labelsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  stepLabel: {
    fontFamily: fonts.body.bold,
    fontSize: 9,
    letterSpacing: 0.4,
    color: colors.text.muted,
    textTransform: "uppercase",
  },
  stepLabelActive: {
    color: colors.status.success,
  },
  footerButton: {
    backgroundColor: colors.background.highlight,
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  footerButtonPressed: {
    opacity: 0.85,
  },
  footerText: {
    fontFamily: fonts.body.medium,
    fontSize: 14,
    color: colors.text.title,
  },
});
