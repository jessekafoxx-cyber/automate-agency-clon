import { Clock, Award, Star, Check, Sparkles, Gift, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/dfy-ai-launch/Reveal";
import { IMG, RESULTS, TESTIMONIALS } from "@/lib/dfy-ai-launch-content";

const RESULT_ICONS: LucideIcon[] = [Clock, Award, Star, Check, Sparkles, Gift];

export function DfyResults() {
  return (
    <section id="why-choose-us" className="px-5 pb-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="m-eyebrow mb-4">Why choose us?</p>
          <h2 className="m-h2">
            The Results <span className="m-accent-text">Speak</span> for Themselves
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {RESULTS.map((r, i) => {
            const Icon: LucideIcon = RESULT_ICONS[i] ?? Sparkles;
            return (
              <Reveal key={`${r.title}-${i}`} delay={(i % 3) * 0.1}>
                <div className="m-card h-full p-8">
                  <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#ff6a00] shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-semibold tracking-[-0.02em]">{r.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#0b0b0b]/65">{r.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function DfyTestimonials() {
  return (
    <section className="px-5 pb-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="m-eyebrow mb-4">Testimonials</p>
          <h2 className="m-h2">
            Our Graduates Don&apos;t Just Learn,{" "}
            <span className="m-accent-text">They Achieve.</span>
          </h2>
        </Reveal>

        <Reveal className="relative mx-auto mt-14 max-w-4xl">
          <div className="relative overflow-hidden rounded-[2rem] border border-[var(--m-border)]">
            <img
              src={IMG.cooperFeatured}
              alt="Cooper Geidt featured testimonial"
              loading="lazy"
              className="aspect-video w-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/10">
              <button
                type="button"
                aria-label="Play testimonial"
                className="flex h-20 w-20 items-center justify-center rounded-full bg-white/95 text-[#0b0b0b] shadow-xl"
              >
                <Sparkles className="h-7 w-7 text-[#ff6a00]" />
              </button>
            </div>
          </div>
          <div className="m-white-card absolute bottom-4 right-4 flex items-center gap-3 p-3 pr-5">
            <img
              src={IMG.cooperCardAvatar}
              alt=""
              className="h-10 w-10 rounded-full object-cover"
            />
            <div>
              <p className="text-sm font-semibold">Cooper Geidt</p>
              <p className="text-xs text-[#0b0b0b]/60">Senior Prompt Engineer</p>
            </div>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={`${t.name}-${i}`} delay={i * 0.08}>
              <div className="m-white-card flex h-full flex-col p-6">
                <div className="flex items-center gap-3">
                  <img
                    src={t.img}
                    alt={t.name}
                    loading="lazy"
                    className="h-11 w-11 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-[#0b0b0b]/55">Senior Prompt Engineer</p>
                  </div>
                </div>
                <p className="m-eyebrow mt-5 text-[#ff6a00]">Before</p>
                <p className="mt-1 text-sm leading-relaxed text-[#0b0b0b]/70">{t.before}</p>
                <p className="m-eyebrow mt-4 text-[#ff6a00]">After</p>
                <p className="mt-1 text-sm leading-relaxed text-[#0b0b0b]/80">{t.after}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
