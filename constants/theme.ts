/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from "react-native";

const tintColorLight = "#0a7ea4";
const tintColorDark = "#fff";

export const Colors = {
  light: {
    bg: "#F0F8FF", // AliceBlue
    text: "#333333",
    accentBlue: "#87CEEB", // SkyBlue
    accentGreen: "#20B2AA", // LightSeaGreen
    positive: "#2E8B57",
    danger: "#DC143C",
    powderBlue: "#B0E0E6",
    paleGreen: "#98FB98",
    peachPuff: "#FFDAB9",
    thistle: "#D8BFD8",
    steel: "#B0C4DE",
    white: "#FFFFFF",
    card: "#FFFFFF",
    border: "#D3D3D3",
  },
  dark: {
    bg: "#F0F8FF", // AliceBlue
    text: "#333333",
    accentBlue: "#87CEEB", // SkyBlue
    accentGreen: "#20B2AA", // LightSeaGreen
    positive: "#2E8B57",
    danger: "#DC143C",
    powderBlue: "#B0E0E6",
    paleGreen: "#98FB98",
    peachPuff: "#FFDAB9",
    thistle: "#D8BFD8",
    steel: "#B0C4DE",
    white: "#FFFFFF",
    card: "#FFFFFF",
    border: "#D3D3D3",
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

export const Type = {
h1: { fontSize: 36, fontWeight: '700' as const },
h2: { fontSize: 28, fontWeight: '700' as const },
h3: { fontSize: 24, fontWeight: '700' as const },
title: { fontSize: 20, fontWeight: '700' as const },
body: { fontSize: 16, fontWeight: '400' as const },
button: { fontSize: 18, fontWeight: '700' as const }
};
