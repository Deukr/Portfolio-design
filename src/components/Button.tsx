"use client";

import Link from "next/link";
import { useId, type ComponentProps, type MouseEvent } from "react";

export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "md" | "lg";

interface CommonProps {
  /** Visual style. `primary` is filled with the accent color; `secondary` is outlined. */
  variant?: ButtonVariant;
  /** `md` is the regular size, `lg` is the large one. */
  size?: ButtonSize;
  /**
   * Below the `md` breakpoint shows the button one step smaller: `lg` looks like `md`,
   * `md` gets compact padding. The touch area stays taller than the visible button.
   */
  compactOnMobile?: boolean;
}

export type ActionButtonProps = CommonProps &
  Omit<ComponentProps<"button">, "disabled" | "className"> & {
    href?: undefined;
    reloadDocument?: never;
    /**
     * Blocks activation but keeps the button focusable.
     * Sets `aria-disabled="true"`, not the native `disabled` attribute.
     */
    disabled?: boolean;
    /**
     * Text shown under a disabled button that explains why it is unavailable.
     * Linked to the button with `aria-describedby`. Shown only while `disabled` is true.
     */
    disabledReason?: string;
  };

export type LinkButtonProps = CommonProps &
  Omit<ComponentProps<"a">, "className" | "href"> & {
    /** Renders a link with the look of a button. Use it to go to another page. */
    href: string;
    /**
     * Loads the target as a new document: a plain `<a>` instead of the client-side `Link`.
     * Nothing of the current page stays in the DOM, so keyboard focus starts from the top.
     */
    reloadDocument?: boolean;
    disabled?: never;
    disabledReason?: never;
  };

export type ButtonProps = ActionButtonProps | LinkButtonProps;

const base =
  "inline-flex items-center justify-center rounded-control border text-button " +
  "motion-safe:transition-feedback motion-safe:not-aria-disabled:active:translate-y-px " +
  "outline-offset-4 focus-visible:outline-3 focus-visible:outline-accent " +
  "aria-disabled:cursor-not-allowed";

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-accent bg-accent text-surface " +
    "not-aria-disabled:hover:border-accent-hover not-aria-disabled:hover:bg-accent-hover " +
    "not-aria-disabled:active:border-accent-hover not-aria-disabled:active:bg-accent-hover " +
    "aria-disabled:border-accent-soft aria-disabled:bg-accent-soft aria-disabled:text-muted",
  secondary:
    "border-muted bg-surface text-text " +
    "not-aria-disabled:hover:bg-accent-soft not-aria-disabled:active:bg-line " +
    "aria-disabled:border-line aria-disabled:text-muted",
};

const sizes: Record<ButtonSize, string> = {
  md: "px-6 py-3",
  lg: "px-8 py-4",
};

// `compactOnMobile`: the visible size below `md`, the regular size from `md`.
const compactSizes: Record<ButtonSize, string> = {
  md: "px-3 py-2 md:px-6 md:py-3",
  lg: "px-6 py-3 md:px-8 md:py-4",
};

// An invisible layer that extends the touch area above and below a compact button.
const touchArea = "relative after:absolute after:inset-x-0 after:-inset-y-2 md:static md:after:hidden";

function classes({ variant = "primary", size = "md", compactOnMobile = false }: CommonProps) {
  return `${base} ${variants[variant]} ${
    compactOnMobile ? `${compactSizes[size]} ${touchArea}` : sizes[size]
  }`;
}

/**
 * Button for actions such as "Contact me" or "View projects".
 * With `href` it is a link that looks like a button.
 * See the Docs page for variants, states, tokens and usage.
 */
export function Button(props: ButtonProps) {
  return props.href === undefined ? <ActionButton {...props} /> : <LinkButton {...props} />;
}

function LinkButton({
  variant,
  size,
  compactOnMobile,
  reloadDocument = false,
  target,
  rel,
  ...rest
}: LinkButtonProps) {
  const Anchor = reloadDocument ? "a" : Link;
  return (
    <Anchor
      {...rest}
      target={target}
      rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
      className={classes({ variant, size, compactOnMobile })}
    />
  );
}

function ActionButton({
  variant,
  size,
  compactOnMobile,
  disabled = false,
  disabledReason,
  type = "button",
  onClick,
  children,
  "aria-describedby": describedBy,
  ...rest
}: ActionButtonProps) {
  const reasonId = useId();
  const hasReason = disabled && Boolean(disabledReason);

  // A native `disabled` button cannot be focused, so activation is blocked here instead.
  // preventDefault also stops form submission. Enter and Space trigger click on a button.
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  }

  const button = (
    <button
      {...rest}
      type={type}
      aria-disabled={disabled || undefined}
      aria-describedby={
        [describedBy, hasReason ? reasonId : undefined].filter(Boolean).join(" ") || undefined
      }
      onClick={handleClick}
      className={classes({ variant, size, compactOnMobile })}
    >
      {children}
    </button>
  );

  if (!hasReason) return button;

  return (
    <div className="inline-flex flex-col items-start gap-2">
      {button}
      <p id={reasonId} className="text-caption text-muted">
        {disabledReason}
      </p>
    </div>
  );
}
