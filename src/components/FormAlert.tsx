import type { ComponentProps } from "react";

export type FormAlertTone = "error" | "success";

export type FormAlertProps = Omit<ComponentProps<"div">, "className" | "title"> & {
  /** `error` for problems, `success` for a confirmed result. */
  tone: FormAlertTone;
  /** Optional bold first line. */
  title?: string;
};

const tones: Record<FormAlertTone, string> = {
  error: "border-danger bg-surface text-danger",
  success: "border-line bg-accent-soft text-accent-hover",
};

/** A message about the whole form: a list of errors or the result of sending. */
export function FormAlert({ tone, title, children, ...rest }: FormAlertProps) {
  return (
    <div
      {...rest}
      className={`rounded-control border px-4 py-3 text-body outline-offset-4 focus-visible:outline-3 focus-visible:outline-accent ${tones[tone]}`}
    >
      {title && <p className="font-bold">{title}</p>}
      {children}
    </div>
  );
}
