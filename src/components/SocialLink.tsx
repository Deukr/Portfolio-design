export type SocialNetwork = "tiktok" | "instagram" | "email" | "linkedin" | "behance";

export interface SocialLinkProps {
  /** The network: sets the icon and the accessible name. */
  network: SocialNetwork;
  /** Address of the profile, or a `mailto:` address for `email`. */
  href: string;
  /** Shows the name under the circle. */
  showLabel?: boolean;
}

// Outline icons drawn with a stroke.
const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const networks: Record<SocialNetwork, { label: string; icon: React.ReactNode }> = {
  tiktok: {
    label: "TikTok",
    icon: (
      <path
        fill="currentColor"
        d="M14 2h4c0 3 2 5 5 5v4c-2 0-4-.7-5-2v8a7 7 0 1 1-7-7v4a3 3 0 1 0 3 3z"
      />
    ),
  },
  instagram: {
    label: "Instagram",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
      </>
    ),
  },
  email: {
    label: "Email",
    icon: (
      <g {...stroke}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </g>
    ),
  },
  linkedin: {
    label: "LinkedIn",
    icon: (
      <g {...stroke}>
        <circle cx="5" cy="5" r="1.5" />
        <path d="M5 10v10M11 20V10M11 14.5a4 4 0 0 1 8 0V20" />
      </g>
    ),
  },
  behance: {
    label: "Behance",
    icon: (
      <g {...stroke}>
        <path d="M2 6h5a3 3 0 0 1 0 6H2zM2 12h5.5a3 3 0 0 1 0 6H2zM2 6v12" />
        <path d="M14 14h8a4 4 0 1 0-1 3M15.5 7h5" />
      </g>
    ),
  },
};

/**
 * Round icon link to a social network profile or an email address.
 * See the Docs page for states, tokens and accessibility.
 */
export function SocialLink({ network, href, showLabel = false }: SocialLinkProps) {
  const { label, icon } = networks[network];
  const mail = href.startsWith("mailto:");
  // The accessible name starts with the visible one.
  const name = mail ? `${label} ${href.slice("mailto:".length)}` : `${label} (opens in a new tab)`;
  const external = mail ? {} : { target: "_blank", rel: "noopener noreferrer" };

  const svg = (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="size-6">
      {icon}
    </svg>
  );

  if (!showLabel) {
    return (
      <a
        href={href}
        {...external}
        aria-label={name}
        className="grid w-fit place-items-center rounded-full border border-accent p-3 text-accent outline-offset-4 hover:bg-accent hover:text-surface active:border-accent-hover active:bg-accent-hover active:text-surface motion-safe:transition-feedback motion-safe:active:translate-y-px focus-visible:outline-3 focus-visible:outline-accent"
      >
        {svg}
      </a>
    );
  }

  return (
    <a
      href={href}
      {...external}
      aria-label={name}
      className="group flex w-fit flex-col items-center gap-3 rounded-control outline-offset-4 focus-visible:outline-3 focus-visible:outline-accent"
    >
      <span className="grid place-items-center rounded-full border border-accent p-3 text-accent group-hover:bg-accent group-hover:text-surface group-active:border-accent-hover group-active:bg-accent-hover group-active:text-surface motion-safe:transition-feedback motion-safe:group-active:translate-y-px">
        {svg}
      </span>
      <span className="text-caption text-muted">{label}</span>
    </a>
  );
}
