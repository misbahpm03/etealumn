"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SignOutButton } from "@/features/auth/sign-out-button";
import type { NavItem } from "@/features/navigation";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { BrandMark } from "./brand-mark";

interface DashboardShellProps {
  /** Surface label shown in the sidebar and top bar. */
  title: string;
  /** Short brand mark, e.g. "Portal" or "Admin". */
  brandMark: string;
  /** Where the brand links back to (usually the surface dashboard). */
  homeHref: string;
  items: ReadonlyArray<NavItem>;
  children: React.ReactNode;
}

/**
 * Shared authenticated shell for the member portal and admin CMS:
 * persistent sidebar on desktop, slide-over navigation on mobile, and a
 * top bar. Keeps the two surfaces visually consistent without duplicating
 * chrome code.
 */
export function DashboardShell({
  title,
  brandMark,
  homeHref,
  items,
  children,
}: DashboardShellProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  // Close the mobile drawer with Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const navList = (label: string) => (
    <nav aria-label={label}>
      <ul className="flex flex-col gap-0.5">
        {items.map((item) => {
          const active = isActive(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={closeMenu}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-all",
                  "focus-visible:ring-2 focus-visible:ring-signal-400 focus-visible:outline-none",
                  active
                    ? "bg-white/10 text-white shadow-[inset_0_1px_0_0_rgb(255_255_255/0.08)]"
                    : "text-zinc-400 hover:bg-white/5 hover:text-white",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-1.5 w-1.5 rounded-full transition-all",
                    active
                      ? "bg-signal-400 shadow-[0_0_10px_2px] shadow-signal-400/60"
                      : "bg-zinc-600 group-hover:bg-zinc-400",
                  )}
                />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );

  const signOutClass =
    "w-full rounded-xl border-white/10 bg-white/5 text-zinc-200 hover:bg-white/10 hover:text-white focus-visible:ring-signal-400 focus-visible:ring-offset-zinc-950";

  const brand = (
    <Link
      href={homeHref}
      className="flex items-center gap-3 rounded-xl focus-visible:ring-2 focus-visible:ring-signal-400 focus-visible:outline-none"
      aria-label={`${title} — dashboard`}
    >
      <BrandMark />
      <span className="leading-tight">
        <span className="block font-display text-base font-semibold text-white">{title}</span>
        <span className="block font-mono text-[10px] tracking-[0.2em] text-signal-300/80 uppercase">
          {brandMark} · ETE Alumni
        </span>
      </span>
    </Link>
  );

  return (
    <div className="flex min-h-screen w-full bg-zinc-50">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-72 shrink-0 flex-col overflow-hidden bg-zinc-950 lg:flex">
        <div aria-hidden="true" className="bg-grid-dark mask-fade-b pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-brand-600/30 blur-3xl"
        />
        <div className="relative px-5 pt-6 pb-8">{brand}</div>
        <div className="relative flex-1 overflow-y-auto px-3">
          <p className="px-3 pb-2 text-[10px] font-semibold tracking-[0.2em] text-zinc-500 uppercase">
            Navigate
          </p>
          {navList(`${title} navigation`)}
        </div>
        <div className="relative space-y-3 border-t border-white/10 p-4">
          <Link
            href={routes.public.home}
            className="flex items-center gap-2 rounded-lg px-2 py-1 text-xs text-zinc-400 hover:text-white focus-visible:ring-2 focus-visible:ring-signal-400 focus-visible:outline-none"
          >
            <span aria-hidden="true">←</span> Public website
          </Link>
          <SignOutButton className={signOutClass} />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile top bar */}
        <div className="sticky top-0 z-30 flex items-center justify-between gap-3 bg-zinc-950 px-4 py-3 sm:px-6 lg:hidden">
          {brand}
          <button
            type="button"
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 text-sm font-medium text-zinc-200 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-signal-400 focus-visible:outline-none"
            aria-expanded={menuOpen}
            aria-controls="dashboard-mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h10" />}
            </svg>
            Menu
          </button>
        </div>

        {menuOpen ? (
          <div
            id="dashboard-mobile-navigation"
            className="animate-fade-up border-b border-white/10 bg-zinc-950 px-4 pt-2 pb-5 sm:px-6 lg:hidden"
          >
            {navList(`${title} mobile navigation`)}
            <div className="mt-4">
              <SignOutButton className={signOutClass} />
            </div>
          </div>
        ) : null}

        <main
          id="main-content"
          className="relative mx-auto w-full max-w-6xl min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-12 lg:py-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-72 bg-linear-to-b from-brand-50/80 to-transparent"
          />
          <div className="relative">{children}</div>
        </main>

        <p className="border-t border-zinc-200 px-4 py-4 text-xs text-zinc-500 sm:px-8 lg:hidden">
          <Link
            href={routes.public.home}
            className="rounded hover:text-brand-700 hover:underline focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:outline-none"
          >
            ← Back to public website
          </Link>
        </p>
      </div>
    </div>
  );
}
