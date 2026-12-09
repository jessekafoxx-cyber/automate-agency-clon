import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowRight, Check, Lock, Mail, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/site/SiteHeader";
import { IMG } from "@/lib/site-content";

const TITLE = "Client Portal | Subtasks.ai";
const DESCRIPTION =
  "Sign in to your Subtasks.ai client portal to view your AI systems, project status, and deliverables.";

export const Route = createFileRoute("/portal")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Instrument+Serif:ital@0;1&display=swap",
      },
    ],
  }),
  component: PortalPage,
});

const PORTAL_PERKS = [
  "Track the status of every AI system we're building",
  "Review and approve deliverables in one place",
  "See your sprint timeline and what's up next",
  "Message your operator and share files securely",
];

const inputClass =
  "w-full rounded-2xl border border-border bg-card px-4 py-3 pl-11 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-foreground/40 focus:outline-none";

function PortalPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="taffy min-h-screen text-foreground">
      <header className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-6">
        <Logo className="h-20" />
        <Link
          to="/"
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Back to site
        </Link>
      </header>

      <main className="mx-auto grid max-w-[1100px] gap-8 px-6 pb-24 pt-6 lg:grid-cols-[1.05fr_1fr] lg:items-stretch">
        {/* Brand panel */}
        <section className="taffy-rise relative flex flex-col justify-between overflow-hidden rounded-[2.5rem] border border-border bg-card/80 p-10 shadow-[0_30px_80px_-30px_oklch(0.16_0.005_260/0.16),inset_0_1px_0_0_oklch(1_0_0/0.9)] backdrop-blur-xl md:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-mint/40 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-lilac/40 blur-3xl"
          />

          <div className="relative">
            <span className="pill-label">Client portal</span>
            <h1 className="mt-6 max-w-md text-4xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-5xl">
              Everything we&apos;re building for you,{" "}
              <span className="font-serif font-normal italic">in one place.</span>
            </h1>
            <p className="mt-5 max-w-sm text-lg leading-relaxed text-muted-foreground">
              Sign in to follow your AI systems, approve work, and stay in the loop on what your
              operator is running this week.
            </p>
          </div>

          <ul className="relative mt-10 space-y-4">
            {PORTAL_PERKS.map((perk) => (
              <li key={perk} className="flex items-start gap-3 text-sm text-foreground">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span>{perk}</span>
              </li>
            ))}
          </ul>

          <figure className="relative mt-10 flex items-center gap-3 rounded-2xl border border-border bg-peach/40 p-4">
            <img
              src={IMG.founder}
              alt="Jesseka Foxx, founder of Subtasks.ai"
              loading="lazy"
              className="h-12 w-12 rounded-full object-cover"
            />
            <figcaption className="text-sm">
              <p className="font-semibold text-foreground">Jesseka Foxx</p>
              <p className="text-muted-foreground">Your operator is one message away.</p>
            </figcaption>
          </figure>
        </section>

        {/* Login card */}
        <section className="taffy-rise flex items-center">
          <div className="w-full rounded-[2.5rem] border border-border bg-card p-8 shadow-[0_30px_80px_-30px_oklch(0.16_0.005_260/0.14)] md:p-10">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <ShieldCheck className="h-4 w-4" />
              Secure client access
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground">
              Welcome <span className="font-serif font-normal italic">back</span>
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Sign in to your portal to pick up where we left off.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-border bg-secondary p-6 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-success/15 text-success">
                  <Check className="h-5 w-5" />
                </span>
                <p className="mt-4 text-sm font-medium text-foreground">
                  This is a demo portal sign-in.
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Client accounts and saved data become available once Cloud is connected. Reach out
                  to your operator and we&apos;ll set you up.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="taffy-secondary mt-6 px-6 py-2.5 text-sm"
                >
                  Back to sign in
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <label className="flex flex-col gap-1.5 text-xs font-medium text-muted-foreground">
                  Email
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@business.com"
                      className={inputClass}
                      autoComplete="email"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-1.5 text-xs font-medium text-muted-foreground">
                  Password
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className={inputClass}
                      autoComplete="current-password"
                    />
                  </div>
                </label>

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-xs text-muted-foreground">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-border accent-foreground"
                    />
                    Remember me
                  </label>
                  <a
                    href="mailto:hello@subtasks.ai"
                    className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Forgot password?
                  </a>
                </div>

                <button type="submit" className="taffy-cta w-full px-6 py-3.5 text-sm">
                  Sign in to portal
                  <ArrowRight className="ml-2 h-4 w-4" />
                </button>

                <p className="text-center text-xs text-muted-foreground">
                  Don&apos;t have an account yet?{" "}
                  <Link to="/book" className="font-medium text-foreground hover:underline">
                    Book a fit call
                  </Link>{" "}
                  to get started.
                </p>
              </form>
            )}

            <div className="mt-8 flex items-center gap-3 rounded-2xl border border-border bg-secondary/60 p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-card text-muted-foreground">
                <Lock className="h-4 w-4" />
              </span>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Your portal is private to you and your operator. We never share access details or
                project files outside your account.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
