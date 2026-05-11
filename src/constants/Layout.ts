import { Dimensions } from "react-native";

const width = Dimensions.get("window").width;
const height = Dimensions.get("window").height;

export default {
  window: {
    width,
    height,
  },
  isSmallDevice: width < 375,

  // WhatsApp Style Spacing
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
  },

  // Header & Tab heights
  headerHeight: 60,
  tabBarHeight: 70,

  // Border Radius
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 20,
    xl: 30,
    pill: 50,
  },
};
