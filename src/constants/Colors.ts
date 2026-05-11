const tintColorLight = "#25D366";
const tintColorDark = "#05a646";

export const Colors = {
  light: {
    text: "#111B21",
    textSecondary: "#667781",
    background: "#FFFFFF",
    backgroundSecondary: "#F0F2F5",
    tint: tintColorLight,
    tabIconDefault: "#667781",
    tabIconSelected: tintColorLight,

    // WhatsApp Specific
    headerBackground: "#075E54",
    headerText: "#FFFFFF",
    chatBackground: "#ECE5DD",
    outgoingBubble: "#DCF8C6",
    incomingBubble: "#FFFFFF",

    // Liquid Glass / Translucent Effects
    glassBackground: "rgba(255, 255, 255, 0.75)",
    glassBorder: "rgba(255, 255, 255, 0.2)",
    blurTint: "light",
  },
  dark: {
    text: "#E9EDEF",
    textSecondary: "#8696A0",
    background: "#0B141A",
    backgroundSecondary: "#111B21",
    tint: tintColorDark,
    tabIconDefault: "#8696A0",
    tabIconSelected: tintColorDark,

    // WhatsApp Specific (Dark Mode)
    headerBackground: "#202C33",
    headerText: "#E9EDEF",
    chatBackground: "#0B141A",
    outgoingBubble: "#005C4B",
    incomingBubble: "#202C33",

    // Liquid Glass / Translucent Effects
    glassBackground: "rgba(17, 27, 33, 0.7)",
    glassBorder: "rgba(255, 255, 255, 0.1)",
    blurTint: "dark",
  },
};

export type ColorTheme = typeof Colors.light;
