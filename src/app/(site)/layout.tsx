import type { Metadata } from "next";
import { pageMetadata, siteTitle, siteUrl } from "@/lib/seo";
import { SiteShell } from "./SiteShell";

// Also the metadata of the home page. Other pages replace it with their own.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata({ title: siteTitle }),
};

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return <SiteShell>{children}</SiteShell>;
}
