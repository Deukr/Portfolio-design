"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/Button";

export interface CopyEmailButtonProps {
  /** The address put on the clipboard. */
  email: string;
}

/** How long the button says "Copied". */
const RESET_DELAY = 2000;

/** A button that copies the email address and confirms it with "Copied". */
export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
      timer.current = window.setTimeout(() => setStatus("idle"), RESET_DELAY);
    } catch {
      // No clipboard access: the address on the page can still be selected by hand.
      setStatus("failed");
    }
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <Button variant="secondary" compactOnMobile onClick={copy}>
        {status === "copied" ? "Copied" : "Copy email"}
      </Button>
      {/* The live region is always on the page, so its new text is announced. */}
      <p role="status" className={status === "failed" ? "text-caption text-danger" : "sr-only"}>
        {status === "copied" && "Copied"}
        {status === "failed" && "Couldn’t copy. Select the address instead."}
      </p>
    </div>
  );
}
