import Link from "next/link";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

type IconName =
  | "about"
  | "alumni"
  | "batches"
  | "archive"
  | "stories"
  | "achievements"
  | "memory"
  | "shield";

const iconPaths: Record<IconName, ReactNode> = {
  about: (
    <>
      <path d="M3 10l9-6 9 6" />
      <path d="M5 10v9h14v-9M9 19v-5h6v5" />
    </>
  ),
  alumni: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5" />
      <path d="M16 4.6a3.5 3.5 0 010 6.8M18.5 14.8c1.6.8 2.6 2.5 3 5.2" />
    </>
  ),
  batches: (
    <>
      <rect x="3" y="4" width="18" height="17" rx="3" />
      <path d="M3 9h18M8 2v4M16 2v4M7.5 13h3M7.5 17h6" />
    </>
  ),
  archive: (
    <>
      <path d="M4 5.5A2.5 2.5 0 016.5 3H20v15H6.5A2.5 2.5 0 004 20.5z" />
      <path d="M4 20.5A2.5 2.5 0 006.5 23H20v-5M9 8h7M9 12h5" />
    </>
  ),
  stories: (
    <>
      <path d="M4 5h16v11H9l-5 4z" />
      <path d="M8 9h8M8 12h5" />
    </>
  ),
  achievements: (
    <>
      <path d="M8 4h8v5a4 4 0 01-8 0z" />
      <path d="M8 6H4.5a3 3 0 003.6 4M16 6h3.5a3 3 0 01-3.6 4M12 13v4M8 21h8M9.5 17h5v4h-5z" />
    </>
  ),
  memory: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </>
  ),
};

function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={cn("h-5 w-5", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconPaths[name]}
    </svg>
  );
}

const exploreLinks: ReadonlyArray<{
  href: string;
  title: string;
  description: string;
  icon: IconName;
  feature?: boolean;
}> = [
  {
    href: routes.public.alumni,
    title: "Alumni Directory",
    description:
      "Find graduates across batches, industries and countries — every profile shown on the member's own privacy terms.",
    icon: "alumni",
    feature: true,
  },
  {
    href: routes.public.archive,
    title: "Academic Archive",
    description:
      "Approved theses, papers and project reports, preserved for the next generation of engineers.",
    icon: "archive",
    feature: true,
  },
  {
    href: routes.public.batches,
    title: "Batches",
    description: "Browse cohorts by admission and graduation year.",
    icon: "batches",
  },
  {
    href: routes.public.stories,
    title: "Stories",
    description: "Journeys and reflections from the community.",
    icon: "stories",
  },
  {
    href: routes.public.achievements,
    title: "Achievements",
    description: "Awards and milestones worth celebrating.",
    icon: "achievements",
  },
  {
    href: routes.public.memory,
    title: "Department Memory",
    description: "Milestones and moments from department history.",
    icon: "memory",
  },
  {
    href: routes.public.about,
    title: "About",
    description: "The department, its mission and this platform.",
    icon: "about",
  },
];

const pillars = [
  {
    kicker: "01",
    title: "Connect",
    body: "Reconnect with classmates, find mentors and see where the ETE community builds its careers.",
  },
  {
    kicker: "02",
    title: "Preserve",
    body: "Keep the department's research and project work findable, citable and safe for years to come.",
  },
  {
    kicker: "03",
    title: "Celebrate",
    body: "Share stories and achievements that show what an ETE education makes possible.",
  },
];

/** Decorative hero visual: a signal network linking the platform's spaces. */
function SignalConstellation() {
  const chips = [
    { label: "Alumni", icon: "alumni" as const, className: "top-[8%] left-[6%]" },
    { label: "Archive", icon: "archive" as const, className: "top-[18%] right-[2%]" },
    { label: "Batches", icon: "batches" as const, className: "bottom-[24%] left-0" },
    { label: "Stories", icon: "stories" as const, className: "bottom-[6%] right-[12%]" },
  ];

  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[30rem]">
      <div className="absolute inset-[12%] rounded-full border border-brand-200/70" />
      <div className="absolute inset-[26%] rounded-full border border-dashed border-brand-300/70" />
      <div className="absolute inset-[40%] rounded-full bg-linear-to-br from-brand-500 via-brand-700 to-zinc-950 shadow-glow" />
      <div className="absolute inset-[40%] flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="h-1/2 w-1/2 text-white" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 12h3.5l2.5-6 4 12 3-8 2 4h5" />
        </svg>
      </div>
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="beam" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--color-brand-500)" stopOpacity="0.7" />
            <stop offset="1" stopColor="var(--color-signal-400)" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <g stroke="url(#beam)" strokeWidth="1.2" fill="none">
          <path d="M70 60 Q140 130 200 200" />
          <path d="M360 100 Q280 140 200 200" />
          <path d="M40 280 Q120 230 200 200" />
          <path d="M320 360 Q270 270 200 200" />
        </g>
        <g fill="var(--color-signal-400)">
          <circle cx="200" cy="48" r="4" />
          <circle cx="352" cy="200" r="4" />
          <circle cx="200" cy="352" r="4" />
          <circle cx="48" cy="200" r="4" />
        </g>
      </svg>
      {chips.map((chip) => (
        <div
          key={chip.label}
          className={cn(
            "absolute flex items-center gap-2 rounded-2xl border border-white/70 bg-white/85 px-3.5 py-2.5 text-sm font-semibold text-zinc-800 shadow-lift backdrop-blur",
            chip.className,
          )}
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
            <Icon name={chip.icon} className="h-4 w-4" />
          </span>
          {chip.label}
        </div>
      ))}
    </div>
  );
}

/** Public home page. */
export default function HomePage() {
  const featured = exploreLinks.filter((link) => link.feature);
  const secondary = exploreLinks.filter((link) => !link.feature);

  return (
    <>
      {/* Hero */}
      <section
        aria-labelledby="home-heading"
        className="relative -mt-18 overflow-hidden pt-18"
      >
        <div aria-hidden="true" className="bg-grid mask-fade-b absolute inset-0" />
        <div
          aria-hidden="true"
          className="absolute -top-32 -left-40 h-[32rem] w-[32rem] rounded-full bg-brand-400/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute top-20 -right-32 h-[26rem] w-[26rem] rounded-full bg-signal-300/30 blur-3xl"
        />
        <Container className="relative grid items-center gap-12 pt-12 pb-20 sm:pt-20 lg:grid-cols-[1.15fr_1fr] lg:pb-28">
          <div className="animate-fade-up">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-200/80 bg-white/80 px-3 py-1 text-xs font-semibold text-brand-700 shadow-xs backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-signal-500" />
              {siteConfig.department}
            </p>
            <h1
              id="home-heading"
              className="mt-6 font-display text-5xl leading-[1.02] font-semibold tracking-tight text-zinc-950 text-balance sm:text-6xl lg:text-7xl"
            >
              Where every <span className="text-gradient-brand italic">signal</span> finds its way home.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-600 text-pretty">
              {siteConfig.description}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href={routes.public.alumni} size="lg">
                Explore the alumni
                <span aria-hidden="true">→</span>
              </Button>
              <Button href={routes.public.archive} size="lg" variant="secondary">
                Browse the archive
              </Button>
            </div>
            <p className="mt-8 flex items-center gap-2 text-sm text-zinc-500">
              <Icon name="shield" className="h-4 w-4 text-brand-500" />
              Only approved, publicly visible content appears on this site.
            </p>
          </div>
          <div className="animate-fade-up [animation-delay:150ms]">
            <SignalConstellation />
          </div>
        </Container>
      </section>

      {/* Pillars */}
      <section aria-labelledby="pillars-heading" className="relative">
        <Container>
          <h2 id="pillars-heading" className="sr-only">
            What this platform is for
          </h2>
          <ul className="grid overflow-hidden rounded-3xl border border-zinc-200/80 bg-white shadow-soft md:grid-cols-3">
            {pillars.map((pillar, index) => (
              <li
                key={pillar.title}
                className={cn(
                  "relative p-8",
                  index > 0 && "border-t border-zinc-200/80 md:border-t-0 md:border-l",
                )}
              >
                <p className="font-mono text-xs font-semibold text-brand-500">{pillar.kicker}</p>
                <p className="mt-3 font-display text-2xl font-semibold text-zinc-950">{pillar.title}</p>
                <p className="mt-2 text-sm leading-6 text-zinc-600">{pillar.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Explore */}
      <section aria-labelledby="explore-heading" className="pt-24">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-brand-600 uppercase">
                <span aria-hidden="true" className="h-px w-6 bg-linear-to-r from-brand-500 to-signal-400" />
                Explore
              </p>
              <h2
                id="explore-heading"
                className="mt-3 font-display text-4xl font-semibold tracking-tight text-zinc-950 text-balance sm:text-5xl"
              >
                Everything the department remembers, in one place.
              </h2>
            </div>
          </div>

          <ul className="mt-10 grid gap-4 lg:grid-cols-2">
            {featured.map((link, index) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "group relative flex h-full min-h-64 flex-col justify-between overflow-hidden rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1",
                    "focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:outline-none",
                    index === 0
                      ? "bg-zinc-950 text-white shadow-lift"
                      : "border border-zinc-200/80 bg-white text-zinc-950 shadow-soft hover:shadow-lift",
                  )}
                >
                  {index === 0 ? (
                    <>
                      <div aria-hidden="true" className="bg-grid-dark absolute inset-0" />
                      <div
                        aria-hidden="true"
                        className="absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-brand-600/40 blur-3xl transition-transform duration-500 group-hover:scale-125"
                      />
                    </>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-signal-200/50 blur-3xl transition-transform duration-500 group-hover:scale-125"
                    />
                  )}
                  <span
                    className={cn(
                      "relative flex h-12 w-12 items-center justify-center rounded-2xl",
                      index === 0
                        ? "bg-white/10 text-signal-300 ring-1 ring-white/15"
                        : "bg-brand-50 text-brand-600 ring-1 ring-brand-100",
                    )}
                  >
                    <Icon name={link.icon} className="h-6 w-6" />
                  </span>
                  <span className="relative mt-10 block">
                    <span className="flex items-center justify-between gap-4">
                      <span className="font-display text-3xl font-semibold">{link.title}</span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-1",
                          index === 0 ? "bg-white text-zinc-950" : "bg-zinc-950 text-white",
                        )}
                      >
                        →
                      </span>
                    </span>
                    <span
                      className={cn(
                        "mt-3 block max-w-md text-base leading-7",
                        index === 0 ? "text-zinc-300" : "text-zinc-600",
                      )}
                    >
                      {link.description}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {secondary.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group flex h-full flex-col rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700 transition-colors group-hover:bg-brand-50 group-hover:text-brand-600">
                    <Icon name={link.icon} />
                  </span>
                  <span className="mt-6 text-base font-semibold text-zinc-950">{link.title}</span>
                  <span className="mt-1 text-sm leading-6 text-zinc-600">{link.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Member CTA */}
      <section aria-labelledby="cta-heading" className="pt-24">
        <Container>
          <div className="relative overflow-hidden rounded-[2rem] bg-linear-to-br from-brand-600 via-brand-700 to-zinc-950 px-8 py-14 text-white shadow-lift sm:px-14">
            <div aria-hidden="true" className="bg-grid-dark absolute inset-0" />
            <div
              aria-hidden="true"
              className="absolute -top-24 right-0 h-80 w-80 rounded-full bg-signal-400/30 blur-3xl"
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 600 120"
              className="absolute right-0 bottom-0 hidden h-32 w-[36rem] text-white/15 lg:block"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M0 80 H200 L230 30 L270 110 L300 50 L330 90 L350 80 H600" />
            </svg>
            <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
              <div>
                <h2 id="cta-heading" className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                  Already part of the ETE family?
                </h2>
                <p className="mt-4 max-w-xl text-lg leading-8 text-brand-100">
                  Sign in to the member portal to update your profile, share your
                  work in the archive and stay close to your batch.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <Button
                  href={routes.public.signIn}
                  size="lg"
                  variant="secondary"
                  className="border-transparent text-zinc-950 hover:text-brand-700"
                >
                  Sign in to the portal
                  <span aria-hidden="true">→</span>
                </Button>
                <Button
                  href={routes.public.about}
                  size="lg"
                  variant="ghost"
                  className="text-white hover:bg-white/10 hover:text-white"
                >
                  Learn more
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
