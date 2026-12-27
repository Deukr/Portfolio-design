export type SocialNetwork = "tiktok" | "instagram";

export interface SocialLinkProps {
  /** The network: sets the icon and the accessible name. */
  network: SocialNetwork;
  /** Address of the profile. */
  href: string;
}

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
};

/**
 * Round icon link to a social network profile.
 * See the Docs page for states, tokens and accessibility.
 */
export function SocialLink({ network, href }: SocialLinkProps) {
  const { label, icon } = networks[network];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (opens in a new tab)`}
      className="grid w-fit place-items-center rounded-full border border-accent p-3 text-accent outline-offset-4 hover:bg-accent hover:text-surface focus-visible:outline-3 focus-visible:outline-accent"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="size-6">
        {icon}
      </svg>
    </a>
  );
}
