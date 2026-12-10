import { useState, type FormEvent } from "react";
import { Float, Reveal } from "./motion";

// Non-standard tracking registration
type StandardTrackingFieldKey = string;
type RegisteredCustomFieldId = string;
type TrackingCustomField = { value?: unknown; label: string };
type TrackingFileField = { file?: File; label: string };
type TrackingImageDataField = { dataUrl?: string; label: string };

const postTrackingEvent = (
  trackingPayload: Record<string, unknown> & {
    formData: Record<StandardTrackingFieldKey, unknown>;
    formLabels: Record<StandardTrackingFieldKey, string>;
  },
  options: {
    customFields?: Record<RegisteredCustomFieldId, TrackingCustomField>;
    fileFields?: Record<RegisteredCustomFieldId, TrackingFileField>;
    imageDataFields?: Record<RegisteredCustomFieldId, TrackingImageDataField>;
  } = {},
) => {
  const { customFields = {}, fileFields = {}, imageDataFields = {} } = options;
  const eventPayload = {
    ...trackingPayload,
    formData: { ...trackingPayload.formData },
    formLabels: { ...trackingPayload.formLabels },
  };
  const body = new FormData();

  for (const [key, field] of Object.entries(customFields)) {
    if (field.value === undefined) continue;
    eventPayload.formData[key] = field.value;
    eventPayload.formLabels[key] = field.label;
  }

  for (const [key, field] of Object.entries(imageDataFields)) {
    const dataUrl = field.dataUrl;
    if (!dataUrl) continue;
    if (!dataUrl.startsWith("data:image/")) {
      throw new Error("Image data field must be a data:image/* base64 string");
    }
    eventPayload.formData[key] = dataUrl;
    eventPayload.formLabels[key] = field.label;
  }

  for (const [key, field] of Object.entries(fileFields)) {
    const file = field.file;
    if (!file) continue;
    if (file.size > 50 * 1024 * 1024) {
      throw new Error("File must be 50 MB or smaller");
    }
    eventPayload.formData[key] = {
      filename: file.name,
      size: file.size,
      type: file.type || "application/octet-stream",
    };
    eventPayload.formLabels[key] = field.label;
    body.append(key, file, file.name);
  }

  for (const key of Object.keys(eventPayload.formData)) {
    eventPayload.formLabels[key] ||= key;
  }

  body.append("event", JSON.stringify(eventPayload));

  fetch("https://backend.leadconnectorhq.com/external-tracking/events", {
    method: "POST",
    headers: {
      version: "2021-07-28",
    },
    body,
  }).catch(() => {});
};

const getTrackingSessionId = () => {
  try {
    const sid = document.cookie.match(/(?:^|;\s*)__vibe_sid=([0-9a-f-]{36})(?:;|$)/)?.[1];
    if (sid) return sid;
  } catch {}
  return crypto.randomUUID();
};

const AUDIT_REEL_IMG =
  "https://vibe.filesafe.space/1796778814187745791/assets/fc6e6885-f150-4a2c-8aaf-838a813455b8.webp";

const bullets = [
  "Your first 3 seconds, scored hook by hook",
  "What your top competitor posts that you don’t",
  "Three quick wins you can post this week",
];

export function AuditForm() {
  const [submitted, setSubmitted] = useState(false);
  const [handle, setHandle] = useState("");
  const [email, setEmail] = useState("");
  const [platform, setPlatform] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!handle.trim() || !email.trim()) return;

    setIsSubmitting(true);

    try {
      const trackingPayload = {
        type: "external_form_submission",
        timestamp: Date.now(),
        formId: "social-audit-form",
        formData: {
          email: email.trim(),
        },
        formLabels: {
          email: "Work Email",
        },
        url: window.location.href,
        title: document.title,
        path: window.location.pathname,
        userAgent: navigator.userAgent,
        trackingId: "tk_cf9f28d726c841b6a6cf8566181a65c2",
        locationId: "Gcrmq8eBp7d3zxnQAOYh",
        projectId: "1796778814187745791",
        sessionId: getTrackingSessionId(),
        properties: {
          deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "desktop",
          source: "ai_studio",
          projectId: "1796778814187745791",
          formName: "Free Social Audit",
        },
      };

      postTrackingEvent(trackingPayload, {
        customFields: {
          "3gitsMYK0PMHPgZawpIl": {
            value: handle.trim(),
            label: "Social Handle",
          },
          iUbGk9A2540Y9PF6qy6q: {
            value: platform || "TikTok",
            label: "Social Platform",
          },
        },
      });
    } catch {
      // ignore
    }

    setIsSubmitting(false);
    setSubmitted(true);
  }

  const inputClass =
    "h-11 w-full rounded-xl border border-black/[0.08] bg-[#f7f7f8] px-3.5 text-sm font-medium text-[#111827] outline-none transition placeholder:text-[#a1a1aa] focus:border-black/30 focus:bg-white focus:ring-2 focus:ring-black/5";
  const labelClass = "mb-1.5 block text-[13px] font-medium text-[#52525b]";

  return (
    <section id="audit" className="relative scroll-mt-24 px-4 py-16 sm:px-6 md:px-8 md:py-24">
      {/* Outer rounded card container with pastel hazes */}
      <div
        className="relative mx-auto max-w-[1520px] overflow-hidden rounded-[28px] border border-black/[0.06] p-7 sm:p-12 md:p-16 lg:p-[72px] shadow-[0_20px_50px_-25px_rgba(0,0,0,0.06)]"
        style={{
          background: "linear-gradient(160deg, #f6f3fc 0%, #ffffff 50%, #fdf5ee 100%)",
        }}
      >
        {/* Haze · lilac (top-left) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[308px] -top-[286px] h-[672px] w-[896px] blur-[30px]"
          style={{
            background:
              "radial-gradient(50% 50%, rgba(220, 214, 244, 0.85) 0%, rgba(220, 214, 244, 0.38) 45%, rgba(220, 214, 244, 0) 100%)",
          }}
        />
        {/* Haze · mint (bottom-left) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[276px] top-[192px] h-[576px] w-[832px] blur-[30px]"
          style={{
            background:
              "radial-gradient(50% 50%, rgba(207, 232, 218, 0.8) 0%, rgba(207, 232, 218, 0.36) 45%, rgba(207, 232, 218, 0) 100%)",
          }}
        />
        {/* Haze · peach (bottom-right) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[532px] top-[206px] h-[608px] w-[896px] blur-[30px]"
          style={{
            background:
              "radial-gradient(50% 50%, rgba(249, 220, 196, 0.85) 0%, rgba(249, 220, 196, 0.38) 45%, rgba(249, 220, 196, 0) 100%)",
          }}
        />
        {/* Haze · sky (top-right) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[754px] -top-[216px] h-[512px] w-[672px] blur-[30px]"
          style={{
            background:
              "radial-gradient(50% 50%, rgba(211, 231, 242, 0.7) 0%, rgba(211, 231, 242, 0.32) 45%, rgba(211, 231, 242, 0) 100%)",
          }}
        />

        {/* Inner Content Grid */}
        <div className="relative z-10 flex flex-col items-start gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          {/* Left Column: Copy, Bullets, and Rating badge */}
          <div className="flex-1 max-w-xl">
            <Reveal>
              {/* Sparkle SVG icon */}
              <div className="mb-4 text-[#f28c38]">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 18 18"
                  fill="none"
                  stroke="#f28c38"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M2.5 11.5 L9 14" />
                  <path d="M6.5 3.5 L11 10.5" />
                  <path d="M14.5 1.5 L14 9" />
                </svg>
              </div>

              {/* Heading */}
              <h2 className="font-display text-4xl font-medium leading-[1.08] tracking-[-0.04em] text-[#111827] sm:text-5xl md:text-[52px]">
                Get a free{" "}
                <span className="font-serif font-normal italic tracking-normal">social audit</span>
              </h2>

              {/* Subtitle */}
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#52525b] sm:text-base">
                Drop your @handle and we&apos;ll send a 10-minute video audit of your profile within
                48 hours.
              </p>

              {/* Checklist items */}
              <ul className="mt-8 flex flex-col gap-3.5">
                {bullets.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#18181b] text-white shadow-2xs">
                      <svg
                        width="10"
                        height="10"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span className="text-[14.5px] font-medium text-[#18181b] sm:text-[15px]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Star rating pill with exact split pill from reference */}
              <div className="mt-9 inline-flex h-10 items-center overflow-hidden rounded-full border border-black/10 bg-white shadow-xs">
                <div
                  className="flex h-full items-center gap-1 px-3 border-r border-black/[0.08]"
                  style={{
                    background: "linear-gradient(#cbe5b3 0%, #b3d498 100%)",
                    boxShadow: "inset 0 1px rgba(255, 255, 255, 0.45)",
                  }}
                  aria-label="5 stars"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="#1e1e1e"
                      aria-hidden="true"
                    >
                      <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z" />
                    </svg>
                  ))}
                </div>
                <div className="px-3.5 text-[13px] font-semibold text-[#18181b]">
                  4.9 from 120+ brands
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Floating Form Card + Overlapping Phone Mockup + Script Note */}
          <div className="relative w-full max-w-[460px] self-end lg:self-center">
            <Reveal delay={0.1}>
              {/* Overlapping Phone Mockup positioned at top right */}
              <div className="pointer-events-none absolute -top-14 -right-2 z-20 sm:-top-16 sm:-right-6 md:-top-16 md:-right-8">
                <Float rotate={7} amplitude={4} duration={6}>
                  <div className="relative aspect-[9/15.5] w-[100px] overflow-hidden rounded-[16px] border-[1.5px] border-[#18181b] bg-[#18181b] shadow-[0_20px_40px_rgba(0,0,0,0.18)] sm:w-[110px]">
                    <img
                      src={AUDIT_REEL_IMG}
                      alt="Example reel reviewed in a free audit"
                      width={450}
                      height={800}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />

                    {/* Gradient legibility fade at bottom */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

                    {/* Top-left chip: ▶ 10:00 */}
                    <div
                      className="absolute left-2 top-2 flex items-center gap-1 rounded-full border border-black/10 px-2 py-0.5 text-[10px] font-semibold text-[#18181b] shadow-xs"
                      style={{
                        background: "linear-gradient(#ffffff 0%, #f3f3f5 50%, #e6e7ec 100%)",
                      }}
                    >
                      <span>▶</span>
                      <span>10:00</span>
                    </div>

                    {/* Bottom label: Your audit */}
                    <div className="absolute bottom-2.5 left-2.5 text-[11px] font-bold text-white drop-shadow-xs">
                      Your audit
                    </div>
                  </div>
                </Float>
              </div>

              {/* White Form Card */}
              <div className="relative rounded-[24px] border border-black/[0.06] bg-white p-7 shadow-[0_20px_40px_rgba(0,0,0,0.08)] sm:p-8">
                {submitted ? (
                  <div className="py-6 text-center">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      <span className="text-xl font-bold">✓</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#111827]">
                      Audit requested for {handle || "your account"}!
                    </h3>
                    <p className="mt-2 text-sm text-[#52525b]">
                      We&apos;ll email the 10-minute breakdown to{" "}
                      <span className="font-semibold text-[#111827]">{email}</span> within 48 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setHandle("");
                        setEmail("");
                        setPlatform("");
                      }}
                      className="mt-6 rounded-full border border-black/10 bg-white px-5 py-2 text-xs font-semibold text-[#27272a] transition hover:bg-neutral-50"
                    >
                      Submit another handle
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between pr-20 sm:pr-24">
                      <p className="font-display text-lg font-semibold text-[#111827] sm:text-xl">
                        Your free audit
                      </p>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f4f4f5] px-2.5 py-1 text-xs font-medium text-[#3f3f46]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" />
                        <span>Free · 48h</span>
                      </span>
                    </div>

                    <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
                      <div>
                        <label htmlFor="audit-handle" className={labelClass}>
                          Instagram or TikTok handle
                        </label>
                        <input
                          id="audit-handle"
                          type="text"
                          required
                          value={handle}
                          onChange={(e) => setHandle(e.target.value)}
                          placeholder="@yourbrand"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor="audit-email" className={labelClass}>
                          Work email
                        </label>
                        <input
                          id="audit-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@brand.com"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor="audit-platform" className={labelClass}>
                          Platform
                        </label>
                        <div className="relative">
                          <select
                            id="audit-platform"
                            value={platform}
                            onChange={(e) => setPlatform(e.target.value)}
                            className={`${inputClass} appearance-none pr-10`}
                          >
                            <option value="">Choose a platform</option>
                            <option value="TikTok">TikTok</option>
                            <option value="Instagram">Instagram</option>
                            <option value="YouTube Shorts">YouTube Shorts</option>
                            <option value="LinkedIn">LinkedIn</option>
                            <option value="Several">Several</option>
                          </select>
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[10px] text-[#71717a]"
                          >
                            ▼
                          </span>
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="mt-2 flex h-12 w-full items-center justify-center rounded-full text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99] disabled:opacity-70"
                        style={{
                          background: "linear-gradient(180deg, #3a3a3a 0%, #161616 100%)",
                          boxShadow:
                            "inset 0px 2px 0px 0px rgba(255, 255, 255, 0.18), inset 0px -2px 0px 0px rgba(0, 0, 0, 0.35), 0px 10px 18px -8px rgba(0, 0, 0, 0.35)",
                        }}
                      >
                        Send my audit
                      </button>

                      <p className="text-center text-[12px] text-[#71717a]">
                        No pitch deck. Just a video, notes and three quick wins.
                      </p>
                    </form>
                  </>
                )}
              </div>

              {/* Hand-drawn note below card on right: ⤷ Sent within 48 hours */}
              <div className="mt-3.5 flex items-center justify-end gap-2 pr-1">
                <svg
                  viewBox="0 0 28 44"
                  fill="none"
                  stroke="#F28C38"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-7 w-4.5 -rotate-[30deg] text-[#F28C38]"
                >
                  <path d="M15 42 C 7 34, 22 24, 14 16 C 11 12.5, 13 8, 14 4" />
                  <path d="M9 8.5 L14 3 L18.5 9" />
                </svg>
                <span className="font-serif text-[17px] italic text-[#18181b] tracking-wide">
                  Sent within 48 hours
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
