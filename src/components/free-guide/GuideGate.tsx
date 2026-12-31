import { ArrowRight, Lock, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import {
  getTrackingSessionId,
  LOCATION_ID,
  postTrackingEvent,
  PROJECT_ID,
  TRACKING_ID,
} from "@/lib/form-tracking";

export const GUIDE_UNLOCK_KEY = "subtasks:guide-unlocked";

export function GuideGate({ onUnlock }: { onUnlock: () => void }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setError("Enter a valid email address to unlock the guide.");
      setStatus("error");
      return;
    }

    setError("");
    setStatus("sending");

    postTrackingEvent({
      type: "external_form_submission",
      timestamp: Date.now(),
      formId: "ai-studio-guide",
      formData: { email: value },
      formLabels: { email: "Email" },
      url: window.location.href,
      title: document.title,
      path: window.location.pathname,
      userAgent: navigator.userAgent,
      trackingId: TRACKING_ID,
      locationId: LOCATION_ID,
      projectId: PROJECT_ID,
      sessionId: getTrackingSessionId(),
      properties: {
        deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "desktop",
        source: "ai_studio",
        projectId: PROJECT_ID,
        formName: "AI Studio Guide",
      },
    });

    try {
      window.localStorage.setItem(GUIDE_UNLOCK_KEY, "1");
    } catch {
      // Storage can be blocked; the guide still unlocks for this visit.
    }

    onUnlock();
  }

  return (
    <div className="rounded-3xl border border-border bg-white/95 p-6 shadow-[0_30px_70px_-30px_rgba(25,20,35,0.35)] backdrop-blur-xl md:p-8">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
        <Lock className="size-3" aria-hidden="true" /> Guide locked
      </span>
      <h2 className="mt-4 text-[clamp(1.5rem,2.6vw,2rem)] font-semibold leading-tight tracking-[-0.035em] text-foreground">
        Enter your email to unlock the guide.
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        All eight steps and the nine copy-paste prompts open right here. No spam — just the
        workflow.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-3" noValidate>
        <label htmlFor="guide-email" className="sr-only">
          Email address
        </label>
        <div className="flex items-center gap-2 rounded-full border border-border bg-white px-4 focus-within:border-foreground/40">
          <Mail className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <input
            id="guide-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === "error") {
                setStatus("idle");
                setError("");
              }
            }}
            placeholder="you@company.com"
            aria-invalid={status === "error"}
            aria-describedby={error ? "guide-email-error" : undefined}
            className="w-full bg-transparent py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground/70"
          />
        </div>
        {error && (
          <p id="guide-email-error" role="alert" className="text-xs font-medium text-destructive">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={status === "sending"}
          className="taffy-cta w-full gap-2 px-6 py-3 text-sm disabled:opacity-70"
        >
          {status === "sending" ? "Unlocking…" : "Unlock the guide"}
          <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      </form>

      <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
        Close the page and come back any time — the guide stays unlocked on this device.
      </p>
    </div>
  );
}
