import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
}

/**
 * The ETE Alumni mark: a signal waveform inside a gradient tile. Purely
 * decorative — callers always provide an accessible label on the link.
 */
export function BrandMark({ className }: BrandMarkProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-linear-to-br from-brand-500 via-brand-700 to-zinc-950 text-white shadow-glow ring-1 ring-white/15",
        className,
      )}
    >
      <span className="absolute -top-3 -right-3 h-8 w-8 rounded-full bg-signal-400/50 blur-md" />
      <svg viewBox="0 0 24 24" className="relative h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12h3.5l2.5-6 4 12 3-8 2 4h5" />
      </svg>
    </span>
  );
}
