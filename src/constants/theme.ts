export const colors = {
  brand: {
    primary: "#4C33CC",
    primaryDark: "#3B25A6",
    accent: "#FFC042",
    accentMuted: "#F5D99B",
  },
  background: {
    screen: "#F7F5FA",
    card: "#FFFFFF",
    highlight: "#FFF1D6",
  },
  text: {
    title: "#4C4766",
    body: "#6F6C80",
    muted: "#BEBCCC",
    inverse: "#FFFFFF",
    dark: "#262333",
  },
  border: {
    subtle: "#E6E4F0",
  },
  status: {
    success: "#00DA6D",
    danger: "#E62E2E",
  },
} as const;

export const fonts = {
  heading: {
    bold: "RobotoCondensed_700Bold",
    boldItalic: "RobotoCondensed_700Bold_Italic",
  },
  body: {
    regular: "Inter_400Regular",
    medium: "Inter_500Medium",
    semiBold: "Inter_600SemiBold",
    bold: "Inter_700Bold",
  },
} as const;
