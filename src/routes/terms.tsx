import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service · Subtasks.ai" },
      {
        name: "description",
        content:
          "The terms for booking a fit call, attending the AI Operations Workshop, and working with Subtasks.ai.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="taffy min-h-screen text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-10">
        <span className="pill-label">Legal</span>
        <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">
          Terms of <span className="font-serif font-normal italic">Service</span>
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">Last updated: December 9, 2026</p>

        <div className="prose mt-10 max-w-none space-y-8 text-[15px] leading-relaxed text-muted-foreground">
          <section>
            <h2 className="text-xl font-semibold text-foreground">Fit calls</h2>
            <p className="mt-3">
              A fit call is a 15-minute conversation to see whether we are a good fit. It is not a
              paid engagement, and either side can decline to move forward.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-foreground">The AI Operations Workshop</h2>
            <p className="mt-3">
              Your seat is confirmed when payment is completed. The workshop is delivered as the
              full recording plus any live sessions and bonuses described on the workshop page. You
              can request a full refund within 7 days of purchase, no questions asked.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-foreground">
              AI Work Sprints & Operations Manager
            </h2>
            <p className="mt-3">
              Scope, timeline, and monthly investment for any sprint or ongoing management are
              agreed in writing before work begins. Any deposit paid toward a sprint is applied to
              that sprint and is non-refundable once the sprint starts.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-foreground">Your content</h2>
            <p className="mt-3">
              You are responsible for the accuracy of the offer details, copy, and access you
              provide. We use what you share to build and run your systems.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-foreground">Contact</h2>
            <p className="mt-3">Questions about these terms? Reach us at hello@subtasks.ai.</p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
