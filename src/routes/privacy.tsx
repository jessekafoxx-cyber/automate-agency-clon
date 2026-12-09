import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy · Subtasks.ai" },
      {
        name: "description",
        content:
          "How Subtasks.ai collects, uses, and protects information you share when you book a call, buy a workshop, or work with us.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="taffy min-h-screen text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-10">
        <span className="pill-label">Legal</span>
        <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">
          Privacy <span className="font-serif font-normal italic">Policy</span>
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">Last updated: December 9, 2026</p>

        <div className="prose mt-10 max-w-none space-y-8 text-[15px] leading-relaxed text-muted-foreground">
          <section>
            <h2 className="text-xl font-semibold text-foreground">What we collect</h2>
            <p className="mt-3">
              When you book a fit call, sign up for the newsletter, or purchase the AI Operations
              Workshop, we collect the details you provide: your name, email, phone number, and what
              you tell us about your business. When you check out, payment is handled by our payment
              processor; we never store your card details.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-foreground">How we use it</h2>
            <p className="mt-3">
              We use your information to prepare for your call, deliver what you bought, send the
              Monday systems notes you signed up for, and improve how we work with clients. We do
              not sell your information.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-foreground">Cookies</h2>
            <p className="mt-3">
              The site uses essential cookies so the booking calendar and checkout work. Analytics
              cookies, if enabled, help us understand which pages are useful. You can disable
              non-essential cookies in your browser.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-foreground">Your choices</h2>
            <p className="mt-3">
              You can ask to see, update, or delete the information we hold about you at any time by
              emailing hello@subtasks.ai. You can unsubscribe from the newsletter with the link in
              every email.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-foreground">Contact</h2>
            <p className="mt-3">Questions about this policy? Reach us at hello@subtasks.ai.</p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
