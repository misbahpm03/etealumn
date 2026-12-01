import type { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

/** Standard empty state — never leave a page section silently blank. */
export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="relative flex flex-col items-center gap-3 overflow-hidden rounded-3xl border border-dashed border-zinc-300 bg-white px-6 py-16 text-center shadow-soft">
      <div aria-hidden="true" className="bg-grid mask-radial absolute inset-0" />
      <span
        aria-hidden="true"
        className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-brand-50 to-signal-50 text-brand-600 ring-1 ring-brand-100"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M2 12h3l3-7 4 14 3-9 2 2h5" />
        </svg>
      </span>
      <h2 className="relative font-display text-2xl font-semibold text-zinc-900">{title}</h2>
      {description ? (
        <p className="relative max-w-md text-sm leading-6 text-zinc-600 text-pretty">{description}</p>
      ) : null}
      {action ? <div className="relative mt-4">{action}</div> : null}
    </div>
  );
}
