import { Arimo } from "next/font/google";

// Arimo has the same metrics as the mockup's Arial and supports Cyrillic.
export const arimo = Arimo({
  subsets: ["latin", "cyrillic"],
  variable: "--font-arimo",
});

// Accent font for headings and figures. Satoshi is not on Google Fonts, so it is
// loaded from the official Fontshare API (Latin only). The same link is in
// .storybook/preview-head.html.
export const satoshiStylesheet = "https://api.fontshare.com/v2/css?f[]=satoshi@700,900&display=swap";
