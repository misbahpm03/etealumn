import type { ReactNode } from "react";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}

/**
 * Consistent page heading block: eyebrow, h1, supporting copy, optional
 * action slot. Every routable page should render exactly one of these.
 */
export function PageHeader({ eyebrow, title, description, actions }: PageHeaderProps) {
  return (
    <div className="relative flex animate-fade-up flex-col gap-4 pb-8 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow ? (
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-brand-600 uppercase">
            <span aria-hidden="true" className="h-px w-6 bg-linear-to-r from-brand-500 to-signal-400" />
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-zinc-950 text-balance sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-3 text-lg leading-8 text-zinc-600 text-pretty">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="flex shrink-0 items-center gap-3">{actions}</div> : null}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-brand-300/70 via-zinc-200 to-transparent"
      />
    </div>
  );
}
