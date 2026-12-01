"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import {
  publicNavItems,
  signInNavItem,
} from "@/features/public/navigation";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { BrandMark } from "./brand-mark";

const focusRing =
  "focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:outline-none";

/** Public website header: floating glass bar with responsive navigation. */
export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === routes.public.home
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-all duration-300",
        scrolled || menuOpen
          ? "border-b border-zinc-200/70 bg-white/80 shadow-soft backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href={routes.public.home}
          className={cn("group flex items-center gap-3 rounded-xl", focusRing)}
          aria-label={`${siteConfig.name} — home`}
        >
          <BrandMark className="transition-transform duration-300 group-hover:-rotate-6" />
          <span className="leading-tight">
            <span className="block font-display text-base font-semibold text-zinc-950">
              {siteConfig.shortName}
            </span>
            <span className="block text-[11px] font-medium tracking-wide text-zinc-500">
              Alumni Network &amp; Academic Archive
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 rounded-full border border-zinc-200/80 bg-white/70 p-1 shadow-xs backdrop-blur lg:flex"
        >
          {publicNavItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-sm font-medium transition-all",
                  focusRing,
                  active
                    ? "bg-zinc-950 text-white shadow-sm"
                    : "text-zinc-600 hover:bg-brand-50 hover:text-brand-700",
                )}
              >
                {item.label === "Department Memory" ? "Memory" : item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button href={signInNavItem.href} size="sm" className="hidden px-4 sm:inline-flex">
            {signInNavItem.label}
            <span aria-hidden="true">→</span>
          </Button>
          <button
            type="button"
            className={cn(
              "inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 shadow-xs hover:text-brand-700 lg:hidden",
              focusRing,
            )}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h10" />}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="animate-fade-up border-t border-zinc-200/70 px-4 pt-3 pb-5 sm:px-6 lg:hidden"
        >
          <ul className="grid grid-cols-2 gap-2">
            {publicNavItems.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block rounded-xl px-3.5 py-3 text-sm font-medium",
                      focusRing,
                      active
                        ? "bg-zinc-950 text-white"
                        : "bg-zinc-100/70 text-zinc-700 hover:bg-brand-50 hover:text-brand-700",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li className="col-span-2 mt-2">
              <Button
                href={signInNavItem.href}
                onClick={closeMenu}
                className="w-full sm:hidden"
              >
                {signInNavItem.label}
              </Button>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
