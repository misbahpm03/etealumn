import { Badge } from "../ui/badge";

interface PlaceholderSectionProps {
  /** What will live here once the feature phase lands. */
  summary: string;
  /** Short list of planned capabilities, if any. */
  planned?: ReadonlyArray<string>;
}

/**
 * Temporary page body for routes whose feature phase has not landed. Every
 * placeholder route renders one of these so "not built yet" is explicit,
 * consistent and still on-brand — never a blank page.
 */
export function PlaceholderSection({ summary, planned = [] }: PlaceholderSectionProps) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-zinc-200/80 bg-white shadow-soft">
      <div aria-hidden="true" className="bg-grid mask-fade-b absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-brand-400/15 blur-3xl"
      />
      <div className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Badge tone="info">
            <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-brand-500" />
            In development
          </Badge>
          <p className="mt-5 font-display text-2xl leading-snug font-semibold text-zinc-900 text-balance">
            This space is being built.
          </p>
          <p className="mt-3 max-w-xl text-base leading-7 text-zinc-600 text-pretty">{summary}</p>
        </div>
        {planned.length > 0 ? (
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-zinc-500 uppercase">
              On the roadmap
            </p>
            <ol className="mt-4 space-y-3">
              {planned.map((item, index) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-zinc-100 bg-zinc-50/80 p-3.5 text-sm leading-6 text-zinc-700"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white font-mono text-xs font-semibold text-brand-600 ring-1 ring-brand-100"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        ) : null}
      </div>
    </section>
  );
}
