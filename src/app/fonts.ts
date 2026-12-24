import { Arimo } from "next/font/google";

// Arimo has the same metrics as the mockup's Arial and supports Cyrillic.
export const arimo = Arimo({
  subsets: ["latin", "cyrillic"],
  variable: "--font-arimo",
});
