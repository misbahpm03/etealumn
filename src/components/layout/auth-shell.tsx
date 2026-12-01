import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { Container } from "../ui/container";
import { BrandMark } from "./brand-mark";

const highlights = [
  "Keep your alumni profile and career story current",
  "Share theses and project reports with the archive",
  "Stay close to your batch and the department",
];

/**
 * Split layout for every authentication page: a branded signal panel on
 * the left and the form card on the right. The panel collapses on mobile.
 */
export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <Container className="py-10 sm:py-16">
      <div className="grid overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-white shadow-lift lg:grid-cols-[1fr_1.1fr]">
        <aside className="relative hidden overflow-hidden bg-zinc-950 p-10 text-white lg:flex lg:flex-col lg:justify-between">
          <div aria-hidden="true" className="bg-grid-dark absolute inset-0" />
          <div
            aria-hidden="true"
            className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-brand-600/40 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -right-20 -bottom-24 h-72 w-72 rounded-full bg-signal-400/25 blur-3xl"
          />
          <div className="relative flex items-center gap-3">
            <BrandMark />
            <span className="font-display text-lg font-semibold">{siteConfig.shortName}</span>
          </div>
          <div className="relative">
            <p className="font-display text-4xl leading-tight font-semibold text-balance">
              Welcome back to the <span className="text-signal-300 italic">network</span>.
            </p>
            <ul className="mt-8 space-y-4">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-zinc-300">
                  <span
                    aria-hidden="true"
                    className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-signal-400/15 text-signal-300 ring-1 ring-signal-400/30"
                  >
                    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <p className="relative font-mono text-xs tracking-wide text-zinc-500">
            {siteConfig.department}
          </p>
        </aside>
        <div className="p-6 sm:p-12 [&_h1]:text-4xl">{children}</div>
      </div>
    </Container>
  );
}
