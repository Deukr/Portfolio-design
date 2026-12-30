import type { Metadata } from "next";
import { Footer } from "@/components/sections/Footer";
import { inter, satoshiStylesheet } from "./fonts";
import { SiteNavigation } from "./SiteNavigation";
import "./globals.css";
import styles from "./layout.module.css";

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
      <body className="bg-canvas text-text">
        {/* Every page marks its main content with id="content". */}
        <a
          href="#content"
          className="sr-only rounded-control bg-surface text-body focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-20 focus:px-4 focus:py-2 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          Skip to content
        </a>
        <div className={`${styles.frame} ${styles.header} relative px-4 pt-4 md:px-8 md:pt-8`}>
          <div className="mx-auto max-w-page">
            <SiteNavigation />
          </div>
        </div>
        {children}
        <div className={`${styles.frame} px-4 pt-section md:px-8`}>
          <div className="mx-auto max-w-page">
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
