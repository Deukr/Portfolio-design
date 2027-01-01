"use client";

import { usePathname } from "next/navigation";
import { Navigation, type NavigationItemId } from "@/components/Navigation";

const pageItems: Record<string, NavigationItemId> = {
  "/": "home",
  "/about": "about",
  "/work": "projects",
  "/contact": "contact",
};

/** The header navigation with the item of the current page marked as active. */
export function SiteNavigation() {
  const pathname = usePathname();
  // A case page belongs to Projects.
  const activeItem = pathname.startsWith("/work/") ? "projects" : pageItems[pathname];
  return <Navigation activeItem={activeItem} />;
}
