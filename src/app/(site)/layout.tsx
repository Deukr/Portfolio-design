import type { Metadata } from "next";
import { SiteShell } from "./SiteShell";

export const metadata: Metadata = {
  title: "Digital Specialist Portfolio",
  description: "Connecting creativity, technology and people.",
};

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return <SiteShell>{children}</SiteShell>;
}
