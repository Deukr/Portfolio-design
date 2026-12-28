import { Inter } from "next/font/google";

// Main font: body text, navigation, buttons and forms.
export const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
});

// Accent font for headings and figures. Satoshi is not on Google Fonts, so it is
// loaded from the official Fontshare API (Latin only). The same link is in
// .storybook/preview-head.html.
export const satoshiStylesheet = "https://api.fontshare.com/v2/css?f[]=satoshi@700,900&display=swap";
