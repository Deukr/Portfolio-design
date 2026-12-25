"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { Button } from "./Button";

export interface DialogProps {
  /** Shows the dialog as a modal window. */
  open: boolean;
  /** Heading of the dialog. It is also its accessible name. */
  title: string;
  /** Body content. */
  children: ReactNode;
  /** Called after the dialog closes: Close button or Escape. Set `open` to `false` here. */
  onClose: () => void;
}

/**
 * Modal window built on the native `<dialog>` element.
 * See the Docs page for props, tokens and accessibility.
 */
export function Dialog({ open, title, children, onClose }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      // The close event is queued: skip it if the dialog has been reopened meanwhile.
      onClose={() => {
        if (!ref.current?.open) onClose();
      }}
      className="m-auto w-full max-w-reading overscroll-contain rounded-card border border-line bg-surface p-8 text-text backdrop:bg-text/40"
    >
      <h2 id={titleId} className="text-heading">
        {title}
      </h2>
      <div className="mt-4 text-body">{children}</div>
      <form method="dialog" className="mt-6">
        <Button type="submit">Close</Button>
      </form>
    </dialog>
  );
}
