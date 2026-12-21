import type { ReactNode } from "react";

export function SubmissionField({ label, error, children }: { label: string; error?: string[]; children: ReactNode }) {
  return (
    <label className="grid gap-2 text-sm font-semibold">
      {label}
      {children}
      {error?.map((message) => <span className="text-xs text-destructive" key={message}>{message}</span>)}
    </label>
  );
}
