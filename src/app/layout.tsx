import type { Metadata } from "next";
import { arimo } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Digital Specialist Portfolio",
  description: "Connecting creativity, technology and people.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={arimo.variable}>
      <body className="bg-canvas text-text">{children}</body>
    </html>
  );
}
