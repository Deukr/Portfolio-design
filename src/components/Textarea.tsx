"use client";

import { useId, type ComponentProps } from "react";
import { fieldClasses } from "./field";

export type TextareaProps = Omit<ComponentProps<"textarea">, "className"> & {
  /** Visible label of the field. */
  label: string;
  /** Help text under the field. Hidden while there is an error. */
  hint?: string;
  /** Error text under the field. When set, the field is marked as invalid. */
  error?: string;
};

/** Multi-line form field with a visible label, a hint and an error message. */
export function Textarea({
  label,
  hint,
  error,
  id,
  rows = 5,
  "aria-describedby": describedBy,
  ...rest
}: TextareaProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const messageId = `${fieldId}-message`;
  const message = error || hint;

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={fieldId} className="text-card-title">
        {label}
      </label>
      <textarea
        {...rest}
        id={fieldId}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={[describedBy, message ? messageId : undefined].filter(Boolean).join(" ") || undefined}
        className={`${fieldClasses} resize-y`}
      />
      {message && (
        <p id={messageId} className={`text-caption ${error ? "text-danger" : "text-muted"}`}>
          {error && <span className="sr-only">Error: </span>}
          {message}
        </p>
      )}
    </div>
  );
}
