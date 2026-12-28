import type { Metadata } from "next";
import { inter, satoshiStylesheet } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Digital Specialist Portfolio",
  description: "Connecting creativity, technology and people.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="stylesheet" href={satoshiStylesheet} />
      </head>
      <body className="bg-canvas text-text">{children}</body>
    </html>
  );
}
