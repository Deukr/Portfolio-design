"use client";

import { useId, type ComponentProps } from "react";
import { fieldClasses } from "./field";

export type InputProps = Omit<ComponentProps<"input">, "className"> & {
  /** Visible label of the field. */
  label: string;
  /** Error text under the field. When set, the field is marked as invalid. */
  error?: string;
};

/** Single-line form field with a visible label and an error message. */
export function Input({ label, error, id, "aria-describedby": describedBy, ...rest }: InputProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const errorId = `${fieldId}-error`;

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={fieldId} className="text-card-title">
        {label}
      </label>
      <input
        {...rest}
        id={fieldId}
        aria-invalid={error ? true : undefined}
        aria-describedby={[describedBy, error ? errorId : undefined].filter(Boolean).join(" ") || undefined}
        className={fieldClasses}
      />
      {error && (
        <p id={errorId} className="text-caption text-danger">
          <span className="sr-only">Error: </span>
          {error}
        </p>
      )}
    </div>
  );
}
