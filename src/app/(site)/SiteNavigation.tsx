"use client";

import { usePathname } from "next/navigation";
import { Navigation, type NavigationItemId } from "@/components/Navigation";

const pageItems: Record<string, NavigationItemId> = {
  "/": "home",
  "/about": "about",
  "/contact": "contact",
};

/** The header navigation with the item of the current page marked as active. */
export function SiteNavigation() {
  return <Navigation activeItem={pageItems[usePathname()]} />;
}
