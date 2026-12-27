export interface ArrowBadgeProps {
  /** `sm` keeps one size. `lg` is the same below `md` and larger from `md`. */
  size?: "sm" | "lg";
  /** Color of the arrow in the resting state. */
  tone?: "accent" | "accent-hover";
  /** Shows the filled state. Without it, the badge fills when its `group` is hovered or focused. */
  active?: boolean;
}

const sizes = { sm: "size-8", lg: "size-8 md:size-10" };

const resting = {
  accent: "border-line bg-surface text-accent",
  "accent-hover": "border-line bg-surface text-accent-hover",
};

/**
 * Decorative round arrow of a clickable card.
 * See the Docs page for sizes, states and usage.
 */
export function ArrowBadge({ size = "sm", tone = "accent", active = false }: ArrowBadgeProps) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full border text-heading motion-safe:transition-colors ${sizes[size]} ${
        active
          ? "border-accent bg-accent text-surface"
          : `${resting[tone]} group-hover:border-accent group-hover:bg-accent group-hover:text-surface group-focus-visible:border-accent group-focus-visible:bg-accent group-focus-visible:text-surface`
      }`}
    >
      ↗
    </span>
  );
}
