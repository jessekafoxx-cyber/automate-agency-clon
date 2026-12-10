import { Calendar, Infinity as InfinityIcon, Wrench, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/dfy-ai-launch/Reveal";
import { ENROLL_FEATURES, FOOTER_LINKS, STUDENT_AVATARS } from "@/lib/dfy-ai-launch-content";

const ENROLL_ICONS: LucideIcon[] = [Calendar, Wrench, InfinityIcon];

export function DfyFinalCta() {
  return (
    <section className="px-5 pb-24 md:px-8">
      <Reveal className="mx-auto max-w-5xl">
        <div className="rounded-[2.5rem] border border-[#ff6a00]/30 bg-gradient-to-b from-[#fff4ec] to-[#ffffff] p-10 text-center shadow-[0_40px_80px_-50px_rgba(255,106,0,0.5)] md:p-16">
          <div className="flex flex-col items-center gap-3">
            <div className="flex -space-x-3">
              {STUDENT_AVATARS.slice(0, 3).map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt="Student headshot"
                  loading="lazy"
                  className="h-12 w-12 rounded-full border-2 border-white object-cover"
                />
              ))}
            </div>
            <p className="m-eyebrow text-[#ff6a00]">Registrations ongoing!</p>
          </div>
          <h2 className="m-h2 mt-6">
            Enroll Now &amp; Get <span className="m-accent-text">Instant Access</span> for $497
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-[#0b0b0b]/70">
            Graduates report promotions, raises, or new opportunities within 3 months.
          </p>
          <p className="mt-3 text-sm text-[#0b0b0b]/50">
            2k+ professionals are already ahead of you
          </p>
          <a href="#pricing" className="m-btn mt-8 px-8 py-4 text-base">
            Enroll Today — Save $169
          </a>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {ENROLL_FEATURES.map((f, i) => {
              const Icon: LucideIcon = ENROLL_ICONS[i] ?? Calendar;
              return (
                <div
                  key={f}
                  className="flex items-center justify-center gap-3 rounded-2xl border border-[var(--m-border)] bg-white p-4 text-sm font-medium"
                >
                  <Icon className="h-4 w-4 shrink-0 text-[#ff6a00]" />
                  {f}
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function DfyFooter() {
  return (
    <footer id="contact" className="border-t border-[var(--m-border)] px-5 py-16 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-4">
        <div>
          <p className="flex items-center gap-2 text-lg font-bold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0b0b0b] text-sm text-white">
              M
            </span>
            Mindly
          </p>
          <p className="mt-4 text-sm text-[#0b0b0b]/60">
            Learn the skill that turns everyday AI into extraordinary results.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[
              { label: "YouTube", href: "https://youtube.com/" },
              { label: "X", href: "https://x.com/" },
              { label: "LinkedIn", href: "https://linkedin.com/" },
              { label: "Instagram", href: "https://instagram.com/" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--m-border)] bg-white text-xs font-semibold transition-colors hover:text-[#ff6a00]"
              >
                {s.label[0]}
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="m-eyebrow">Links</p>
          <ul className="mt-4 space-y-2 text-sm text-[#0b0b0b]/70">
            {FOOTER_LINKS.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="hover:text-[#ff6a00]">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="m-eyebrow">Others</p>
          <ul className="mt-4 space-y-2 text-sm text-[#0b0b0b]/70">
            <li>
              <a href="/terms" className="hover:text-[#ff6a00]">
                Terms of Service
              </a>
            </li>
            <li>
              <a href="/privacy" className="hover:text-[#ff6a00]">
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="m-eyebrow">Contact</p>
          <div className="mt-4 space-y-4 text-sm">
            <div>
              <p className="font-medium">help@mindly.com</p>
              <p className="text-xs text-[#0b0b0b]/50">For all your questions</p>
              <p className="text-xs text-[#0b0b0b]/50">+1 (464) 7315-0235</p>
              <p className="text-xs text-[#0b0b0b]/50">9am-8pm ET, Mon-Thu · 9am-6pm ET, Fri-Sun</p>
            </div>
            <div>
              <p className="font-medium">press@mindly.com</p>
              <p className="text-xs text-[#0b0b0b]/50">For all media inquiries</p>
            </div>
            <div>
              <p className="font-medium">1509 Capitol Street</p>
              <p className="text-xs text-[#0b0b0b]/50">Suite #1092B, Kansas, MS 10921</p>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-6xl border-t border-[var(--m-border)] pt-6 text-center text-xs text-[#0b0b0b]/40">
        © 2026 Mindly. All rights reserved.
      </div>
    </footer>
  );
}
