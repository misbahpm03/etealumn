import Link from "next/link";
import { Card } from "@/components/ui/card";
import { routes } from "@/lib/routes";
import type { SafePublicProfile } from "@/types";

/**
 * Public directory card. Renders ONLY the safe projection (no contact
 * details on cards — those live on the detail page, still flag-gated).
 * Server component: zero client JavaScript.
 */
export function ProfileCard({ profile }: { profile: SafePublicProfile }) {
  const name = profile.displayName ?? profile.fullName;
  const headline = [profile.currentDesignation, profile.currentCompany]
    .filter((part) => part !== null && part !== "")
    .join(" · ");
  const batchLine = [
    profile.batchName,
    profile.graduationYear ? `Class of ${profile.graduationYear}` : null,
  ]
    .filter((part) => part !== null)
    .join(" · ");

  return (
    <Card className="group relative flex gap-4 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lift">
      {profile.hasPhoto ? (
        // Photo bytes come from the server endpoint (eligibility-checked,
        // short-lived signed URL) — the browser never sees storage paths.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={routes.public.alumniPhoto(profile.slug)}
          alt=""
          width={64}
          height={64}
          loading="lazy"
          className="h-16 w-16 shrink-0 rounded-2xl bg-zinc-100 object-cover ring-1 ring-zinc-200"
        />
      ) : (
        <span
          aria-hidden="true"
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-brand-500 to-brand-800 font-display text-2xl font-semibold text-white shadow-glow"
        >
          {name.charAt(0).toUpperCase()}
        </span>
      )}
      <div className="min-w-0">
        <Link
          href={routes.public.alumniProfile(profile.slug)}
          className="block truncate text-base font-semibold text-zinc-950 after:absolute after:inset-0 after:rounded-2xl group-hover:text-brand-700 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:outline-none"
        >
          {name}
        </Link>
        {headline !== "" && (
          <p className="mt-0.5 truncate text-sm text-zinc-600">{headline}</p>
        )}
        {batchLine !== "" && (
          <p className="mt-0.5 truncate text-sm text-zinc-500">{batchLine}</p>
        )}
        {profile.location && (
          <p className="mt-0.5 truncate text-sm text-zinc-500">
            {profile.location}
          </p>
        )}
      </div>
    </Card>
  );
}
