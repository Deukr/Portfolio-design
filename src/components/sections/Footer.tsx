// A client component, because it shares the list of links with Navigation.
"use client";

import { navigationItems } from "@/components/Navigation";
import { SocialLink, type SocialNetwork } from "@/components/SocialLink";

const socialLinks: { network: SocialNetwork; href: string }[] = [
  { network: "tiktok", href: "https://www.tiktok.com/@yuliyacherepanova_music" },
  { network: "instagram", href: "https://www.instagram.com/art.aigallery/" },
];

const focusRing = "outline-offset-4 focus-visible:outline-3 focus-visible:outline-accent";

/** The page footer: logo, section links, social profiles and the copyright line. */
export function Footer() {
  return (
    <footer id="footer" className="border-t border-line bg-canvas py-6 md:py-8">
      <div className="grid grid-cols-1 items-center justify-items-center gap-6 md:grid-cols-3 lg:grid-cols-4">
        {/* "/#top" scrolls to the start of the page and leaves the open views alone. */}
        {/* A plain link like the others: the browser handles the hash itself and fires "hashchange". */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a
          href="/#top"
          aria-label="PORTFOLIO, back to top"
          className={`rounded-control text-text underline decoration-transparent hover:decoration-current active:text-accent-hover motion-safe:transition-feedback md:justify-self-start ${focusRing}`}
        >
          <span className="text-card-title md:text-heading">PORTFOLIO</span>
        </a>

        {/* The links take two grid columns, so they stay on one line from md. */}
        <nav aria-label="Footer" className="md:col-span-2 md:justify-self-end lg:justify-self-center">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navigationItems.map(({ id, label, href }) => (
              <li key={id}>
                <a
                  href={href}
                  className={`block rounded-control py-2 text-body text-text underline decoration-transparent hover:decoration-current active:text-accent-hover motion-safe:transition-feedback ${focusRing}`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul
          aria-label="Social media"
          className="flex gap-3 md:col-span-3 lg:col-span-1 lg:justify-self-end"
        >
          {socialLinks.map(({ network, href }) => (
            <li key={network}>
              <SocialLink network={network} href={href} />
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-8 border-t border-line pt-6 text-center text-caption text-muted">
        © 2026 Yuliya Cherepanova. All rights reserved.
      </p>
    </footer>
  );
}
