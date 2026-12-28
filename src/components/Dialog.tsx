"use client";

import { useEffect, useId, useRef, type MouseEvent, type ReactNode } from "react";
import { Button } from "./Button";
import styles from "./Dialog.module.css";

export interface DialogProps {
  /** Shows the dialog as a modal window. */
  open: boolean;
  /** Heading of the dialog. It is also its accessible name. */
  title: string;
  /** Body content. */
  children: ReactNode;
  /** Called after the dialog closes: Close button or Escape. Set `open` to `false` here. */
  onClose: () => void;
  /**
   * `reading` is a short message. `wide` is for long content with images: Close is at the top
   * and a click on the backdrop closes the dialog too.
   */
  size?: "reading" | "wide";
}

/**
 * Modal window built on the native `<dialog>` element.
 * See the Docs page for props, tokens and accessibility.
 */
export function Dialog({ open, title, children, onClose, size = "reading" }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const wide = size === "wide";

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // A click on the backdrop targets the dialog itself, but lands outside its box.
  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target !== event.currentTarget) return;
    const box = event.currentTarget.getBoundingClientRect();
    const inside =
      event.clientX >= box.left &&
      event.clientX <= box.right &&
      event.clientY >= box.top &&
      event.clientY <= box.bottom;
    if (!inside) event.currentTarget.close();
  }

  const heading = (
    <h2 id={titleId} className="font-display text-heading">
      {title}
    </h2>
  );

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      // The close event is queued: skip it if the dialog has been reopened meanwhile.
      onClose={() => {
        if (!ref.current?.open) onClose();
      }}
      onClick={wide ? handleBackdropClick : undefined}
      className={`m-auto w-full overscroll-contain rounded-card border border-line bg-surface text-text backdrop:bg-text/40 ${
        wide ? `${styles.wide} p-4 md:p-8` : "max-w-reading p-8"
      }`}
    >
      {wide ? (
        <>
          <form method="dialog" className="flex items-start justify-between gap-4">
            {heading}
            <Button type="submit" variant="secondary">
              Close
            </Button>
          </form>
          <div className="mt-4 text-body">{children}</div>
        </>
      ) : (
        <>
          {heading}
          <div className="mt-4 text-body">{children}</div>
          <form method="dialog" className="mt-6">
            <Button type="submit">Close</Button>
          </form>
        </>
      )}
    </dialog>
  );
}
