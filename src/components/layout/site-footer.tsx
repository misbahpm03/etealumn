import Link from "next/link";
import { siteConfig } from "@/config/site";
import { publicNavItems, signInNavItem } from "@/features/public/navigation";
import { BrandMark } from "./brand-mark";

/** Public website footer: dark, editorial, with a signal-wave signature. */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 overflow-hidden bg-zinc-950 text-zinc-300">
      <div aria-hidden="true" className="bg-grid-dark mask-fade-b absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-brand-600/25 blur-3xl"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-0 h-12 w-full text-signal-400/40"
      >
        <path
          d="M0 30 H360 L390 8 L420 52 L450 18 L480 42 L510 30 H1200"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>

      <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-4 pt-20 pb-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <BrandMark />
            <p className="font-display text-xl font-semibold text-white">{siteConfig.shortName}</p>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-7 text-zinc-400">
            {siteConfig.description}
          </p>
          <Link
            href={signInNavItem.href}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-signal-400/40 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-signal-400 focus-visible:outline-none"
          >
            <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-signal-400" />
            Member sign in
          </Link>
        </div>
        <nav aria-label="Footer">
          <p className="text-xs font-semibold tracking-[0.18em] text-zinc-500 uppercase">Explore</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
            {publicNavItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded text-sm text-zinc-300 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-signal-400 focus-visible:outline-none"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-zinc-500 uppercase">Department</p>
          <p className="mt-4 text-sm leading-7 text-zinc-300">
            {siteConfig.department}
            <br />
            <span className="text-zinc-500">{siteConfig.institution}</span>
          </p>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {year} {siteConfig.department}. All rights reserved.</p>
          <p className="font-mono tracking-wide">Connecting generations of engineers.</p>
        </div>
      </div>
    </footer>
  );
}
