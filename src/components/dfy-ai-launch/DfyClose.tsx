import { useState } from "react";
import { ChevronDown, HelpCircle, Instagram, Linkedin, Youtube } from "lucide-react";
import { Reveal } from "@/components/dfy-ai-launch/Reveal";
import { IMG, FAQS, INSTRUCTOR_FEATURED, PARTNERS } from "@/lib/dfy-ai-launch-content";
import { MarqueeRow } from "@/components/dfy-ai-launch/MarqueeRow";

export function DfyInstructor() {
  return (
    <section className="px-5 pb-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="m-eyebrow mb-4">Meet your instructor</p>
          <h2 className="m-h2">
            Your Guide to the <span className="m-accent-text">AI Revolution</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="mx-auto mt-14 max-w-4xl">
          <div className="m-white-card p-8 md:p-12">
            <div className="flex flex-col items-center gap-8 md:flex-row md:items-start">
              <img
                src={IMG.instructor}
                alt="Cooper Geidt, instructor"
                loading="lazy"
                className="h-56 w-56 shrink-0 rounded-3xl object-cover"
              />
              <div>
                <p className="text-2xl font-semibold">Cooper Geidt</p>
                <p className="text-sm text-[#ff6a00]">Senior Prompt Engineer</p>
                <p className="m-eyebrow mt-6">Bio</p>
                <p className="mt-2 text-[15px] leading-relaxed text-[#0b0b0b]/75">
                  My work has been featured in [Forbes, TechCrunch] and I&apos;ve helped teams at
                  [Company Name, e.g., Salesforce] build their AI strategies. I&apos;ve distilled
                  everything I&apos;ve learned into this single program. My success is measured by
                  your success. Let&apos;s get started.
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <a
                    href="https://youtube.com/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="YouTube"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--m-border)] bg-white transition-colors hover:text-[#ff6a00]"
                  >
                    <Youtube className="h-4 w-4" />
                  </a>
                  <a
                    href="https://linkedin.com/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--m-border)] bg-white transition-colors hover:text-[#ff6a00]"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a
                    href="https://x.com/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="X"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--m-border)] bg-white transition-colors hover:text-[#ff6a00]"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                  <a
                    href="https://instagram.com/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--m-border)] bg-white transition-colors hover:text-[#ff6a00]"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                </div>
                <p className="mt-5 text-sm font-semibold">240K+ Followers</p>
              </div>
            </div>
            <p className="m-eyebrow mt-10 text-center">As featured on</p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-lg font-bold text-[#0b0b0b]/35">
              {INSTRUCTOR_FEATURED.map((f, i) => (
                <span key={`${f}-${i}`}>{f}</span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function DfyCommunity() {
  return (
    <section className="px-5 pb-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-4xl text-center">
          <h2 className="m-h2">
            Join an <span className="m-accent-text">Exclusive</span> Network of AI Innovators
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#0b0b0b]/65">
            Join our private community to access discussions, job opportunities, and insights you
            won&apos;t find on Twitter or any public forum.
          </p>
          <a href="#" className="m-btn mt-8">
            Join Our Community — It&apos;s Free
          </a>
        </Reveal>
        <Reveal delay={0.1} className="mt-14">
          <img
            src={IMG.globe}
            alt="Mindly community network"
            loading="lazy"
            className="mx-auto w-full max-w-4xl rounded-[2rem] object-cover"
          />
        </Reveal>
        <Reveal delay={0.15} className="mt-12 text-center">
          <p className="text-2xl font-semibold">Our grads work here:</p>
          <p className="m-eyebrow mt-2">Top AI companies</p>
        </Reveal>
        <div className="mt-6">
          <MarqueeRow items={PARTNERS} />
        </div>
      </div>
    </section>
  );
}

export function DfyFaq() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section id="faqs" className="px-5 pb-24 md:px-8">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <p className="m-eyebrow mb-4">FAQ</p>
          <h2 className="m-h2">Frequently Asked Questions</h2>
        </Reveal>
        <div className="mt-12 space-y-3">
          {FAQS.map((f, i) => {
            const open = openFaq === i;
            return (
              <Reveal key={f.q} delay={i * 0.05}>
                <div className="m-white-card overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="flex items-center gap-3 text-[15px] font-medium">
                      <HelpCircle className="h-5 w-5 shrink-0 text-[#ff6a00]" />
                      {f.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                  {open && (
                    <div className="px-6 pb-6 text-[15px] leading-relaxed text-[#0b0b0b]/70">
                      {f.a}
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
        <Reveal delay={0.2} className="mt-12 text-center">
          <p className="text-[#0b0b0b]/70">
            Still got questions? Reach out, we&apos;re here to help
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a href="#contact" className="m-btn-ghost">
              Reach out to us
            </a>
            <a href="#pricing" className="m-btn">
              Get this template
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
