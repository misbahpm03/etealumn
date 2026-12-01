import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { routes } from "@/lib/routes";

export const metadata: Metadata = { title: "Page not found" };

/** Global 404 page. */
export default function NotFound() {
  return (
    <Container narrow className="py-16 sm:py-24">
      <p
        aria-hidden="true"
        className="text-gradient-brand text-center font-display text-[7rem] leading-none font-semibold tracking-tighter sm:text-[10rem]"
      >
        404
      </p>
      <p className="mt-2 mb-10 text-center font-mono text-xs tracking-[0.2em] text-zinc-500 uppercase">
        Signal lost
      </p>
      <EmptyState
        title="Page not found"
        description="The page you are looking for does not exist or may have been moved."
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <Button href={routes.public.home}>Go to home page</Button>
            <Button href={routes.portal.dashboard} variant="secondary">
              Open member portal
            </Button>
          </div>
        }
      />
    </Container>
  );
}
