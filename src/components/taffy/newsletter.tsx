import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  }

  const linkClass = "text-[14px] text-muted-foreground hover:text-foreground transition-colors";

  return (
    <section className="relative px-4 pb-12 sm:px-6 md:px-8">
      {/* Frosted grand card matching Image 2 */}
      <div className="mx-auto max-w-7xl rounded-[2.5rem] border border-black/[0.06] bg-white/80 p-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.07)] backdrop-blur-xl sm:p-12 md:p-14">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Growth notes Newsletter (approx 6 cols) */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl md:text-[42px] leading-tight">
              Growth notes, <span className="font-serif font-normal italic">every Monday</span>
            </h2>
            <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-muted-foreground sm:text-base">
              One short email with the hooks, formats and numbers that worked for our clients last
              week.
            </p>

            <div className="mt-7">
              {subscribed ? (
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">
                  <span>✓</span>
                  <span>You’re on the list. See you Monday.</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="relative flex max-w-md items-center">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@brand.com"
                    aria-label="Work email address"
                    className="h-12 w-full rounded-full border border-black/[0.08] bg-white px-5 pr-32 text-sm text-foreground outline-none shadow-2xs placeholder:text-muted-foreground focus:ring-2 focus:ring-neutral-900/10"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 h-9 rounded-full bg-[#18181b] px-5 text-xs font-semibold text-white shadow-xs transition-all duration-200 hover:bg-[#27272a] active:scale-95"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: 3 Navigation columns (approx 6 cols) */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6">
            {/* Services */}
            <div>
              <p className="mb-4 text-[14px] font-semibold tracking-tight text-foreground">
                Services
              </p>
              <ul className="flex flex-col gap-2.5">
                <li>
                  <a href="#services" className={linkClass}>
                    Short-form content
                  </a>
                </li>
                <li>
                  <a href="#services" className={linkClass}>
                    Creator & UGC ads
                  </a>
                </li>
                <li>
                  <a href="#services" className={linkClass}>
                    Paid social
                  </a>
                </li>
                <li>
                  <a href="#services" className={linkClass}>
                    Strategy & analytics
                  </a>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <p className="mb-4 text-[14px] font-semibold tracking-tight text-foreground">
                Company
              </p>
              <ul className="flex flex-col gap-2.5">
                <li>
                  <a href="#results" className={linkClass}>
                    Results
                  </a>
                </li>
                <li>
                  <a href="#pricing" className={linkClass}>
                    Pricing
                  </a>
                </li>
                <li>
                  <Link to="/book" className={linkClass}>
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <p className="mb-4 text-[14px] font-semibold tracking-tight text-foreground">
                Contact
              </p>
              <ul className="flex flex-col gap-2.5">
                <li>
                  <a href="mailto:hello@taffy.co" className={linkClass}>
                    hello@taffy.co
                  </a>
                </li>
                <li className="text-[14px] text-muted-foreground">Austin, TX</li>
                <li>
                  <Link to="/book" className={linkClass}>
                    Book a call
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
