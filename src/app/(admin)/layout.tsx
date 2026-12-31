import type { Metadata } from "next";
import KeystaticApp from "./keystatic/keystatic";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

/** A separate root layout: the admin fills the screen, without the site styles. */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <KeystaticApp />
        {/* The page is empty, but Next.js expects the layout to render it. */}
        {children}
      </body>
    </html>
  );
}
