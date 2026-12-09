import { useEffect, useMemo, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { endOfMonth, format, startOfMonth } from "date-fns";
import { ArrowLeft, Check, Lock } from "lucide-react";
import { BookingCalendar } from "./BookingCalendar";
import {
  INTERESTS,
  TEAM_SIZES,
  START_TIMELINES,
  fetchFreeSlots,
  getTimezone,
  submitBooking,
} from "@/lib/booking";
import type { BookingFormValues, SlotsByDay } from "@/lib/booking";

type Step = 1 | 2 | 3;

const EMPTY_FORM: BookingFormValues = {
  name: "",
  email: "",
  phone: "",
  startTimeline: "",
  interest: "",
  teamSize: "",
  notes: "",
};

const STORAGE_KEY = "subtasks:booking-details";

function loadStoredForm(): BookingFormValues {
  if (typeof window === "undefined") return EMPTY_FORM;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_FORM;
    const parsed = JSON.parse(raw) as Partial<BookingFormValues>;
    return { ...EMPTY_FORM, ...parsed };
  } catch {
    return EMPTY_FORM;
  }
}

function saveStoredForm(form: BookingFormValues) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
  } catch {
    /* ignore */
  }
}

function clearStoredForm() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

const inputClass =
  "w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-foreground/40 focus:outline-none";

const labelClass = "flex flex-col gap-1.5 text-xs font-medium text-muted-foreground";

const dayKey = (date: Date) => format(date, "yyyy-MM-dd");

const formatSlot = (iso: string) => format(new Date(iso), "h:mm a");

export function BookingFlow() {
  const [step, setStep] = useState<Step>(1);
  const [month, setMonth] = useState(() => startOfMonth(new Date()));
  const [slotsByDay, setSlotsByDay] = useState<SlotsByDay>({});
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [slotsError, setSlotsError] = useState(false);
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [form, setForm] = useState<BookingFormValues>(loadStoredForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const availableDays = useMemo(() => new Set(Object.keys(slotsByDay)), [slotsByDay]);

  // Load open slots for the visible month whenever the calendar moves.
  useEffect(() => {
    let cancelled = false;
    setLoadingSlots(true);
    setSlotsError(false);

    fetchFreeSlots(startOfMonth(month).getTime(), endOfMonth(month).getTime())
      .then((result) => {
        if (!cancelled) setSlotsByDay(result);
      })
      .catch(() => {
        if (!cancelled) setSlotsError(true);
      })
      .finally(() => {
        if (!cancelled) setLoadingSlots(false);
      });

    return () => {
      cancelled = true;
    };
  }, [month]);

  const daySlots = date ? (slotsByDay[dayKey(date)] ?? []) : [];

  const setField =
    (key: keyof BookingFormValues) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((current) => {
        const next = { ...current, [key]: e.target.value };
        saveStoredForm(next);
        return next;
      });

  const handlePickDay = (day: Date) => {
    setDate(day);
    setTime(null);
  };

  // Step 1: collect details, then unlock the calendar.
  const handleDetailsSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStep(2);
  };

  // Step 2: book the selected slot with the details already collected.
  const handleBookingSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!date || !time) return;

    setSubmitting(true);
    setSubmitError(false);
    try {
      await submitBooking(form, time);
      const key = dayKey(date);
      setSlotsByDay((prev) => ({
        ...prev,
        [key]: (prev[key] ?? []).filter((slot) => slot !== time),
      }));
      setStep(3);
      clearStoredForm();
    } catch {
      setSubmitError(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    clearStoredForm();
    setStep(1);
    setDate(null);
    setTime(null);
    setForm(EMPTY_FORM);
    setSubmitError(false);
  };

  const selectedLabel =
    date && time ? `${format(date, "EEEE, MMMM d")} · ${formatSlot(time)}` : null;

  return (
    <div className="rounded-[2rem] border border-border bg-card/80 p-6 shadow-[0_30px_80px_-30px_oklch(0.16_0.005_260/0.18),inset_0_1px_0_0_oklch(1_0_0/0.9)] backdrop-blur-xl md:p-10">
      <Stepper step={step} />

      {/* STEP 1 — Details first, calendar blurred until submitted */}
      {step === 1 && (
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <form onSubmit={handleDetailsSubmit} className="space-y-5">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                Your <span className="font-serif font-normal italic">details</span>
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Tell us about your business first. Scheduling opens once you submit.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className={labelClass}>
                Name
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={setField("name")}
                  placeholder="Jamie Rivera"
                  className={inputClass}
                  autoComplete="name"
                />
              </label>
              <label className={labelClass}>
                Work email
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={setField("email")}
                  placeholder="you@business.com"
                  className={inputClass}
                  autoComplete="email"
                />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className={labelClass}>
                Phone
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={setField("phone")}
                  placeholder="(555) 123-4567"
                  className={inputClass}
                />
              </label>
              <label className={labelClass}>
                When would you like to start?
                <select
                  required
                  value={form.startTimeline}
                  onChange={setField("startTimeline")}
                  className={inputClass}
                >
                  <option value="">Choose one</option>
                  {START_TIMELINES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className={labelClass}>
                What are you interested in?
                <select
                  required
                  value={form.interest}
                  onChange={setField("interest")}
                  className={inputClass}
                >
                  <option value="">Choose one</option>
                  {INTERESTS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
              <label className={labelClass}>
                Team size
                <select
                  value={form.teamSize}
                  onChange={setField("teamSize")}
                  className={inputClass}
                >
                  <option value="">Choose one</option>
                  {TEAM_SIZES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className={labelClass}>
              Anything we should know?
              <textarea
                rows={3}
                value={form.notes}
                onChange={setField("notes")}
                placeholder="What you sell, what takes up your time, what you've tried so far…"
                className={`${inputClass} resize-none`}
              />
            </label>

            <button type="submit" className="taffy-cta w-full px-6 py-3.5 text-sm">
              Continue to scheduling
            </button>
          </form>

          {/* Blurred calendar preview — unlocks after the form above is submitted */}
          <div className="relative">
            <div className="pointer-events-none select-none blur-[7px]" aria-hidden>
              <BookingCalendar
                month={month}
                onMonthChange={() => {}}
                selected={null}
                onSelect={() => {}}
                availableDays={availableDays}
                loading={loadingSlots}
              />
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl bg-card/30 text-center backdrop-blur-[1px]">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-muted-foreground">
                <Lock className="h-5 w-5" />
              </span>
              <p className="max-w-[15rem] text-sm font-medium text-muted-foreground">
                Submit your details to unlock open days and times.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* STEP 2 — Calendar unblurred, pick day + time, then book */}
      {step === 2 && (
        <form onSubmit={handleBookingSubmit} className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-secondary px-4 py-3">
            <p className="text-sm">
              <span className="text-muted-foreground">Booking for:</span>{" "}
              <span className="font-semibold text-foreground">{form.name}</span>{" "}
              <span className="text-muted-foreground">· {form.email}</span>
            </p>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Edit details
            </button>
          </div>

          <div className="grid gap-8 md:grid-cols-[1.2fr_1fr]">
            <BookingCalendar
              month={month}
              onMonthChange={(next) => {
                setMonth(next);
                setDate(null);
                setTime(null);
              }}
              selected={date}
              onSelect={handlePickDay}
              availableDays={availableDays}
              loading={loadingSlots}
            />

            <div className="flex flex-col">
              <p className="text-sm font-semibold text-foreground">
                {date ? format(date, "EEEE, MMMM d") : "Select a day"}
              </p>

              {slotsError && (
                <p className="mt-4 text-sm text-destructive">
                  We couldn&apos;t load open times. Please refresh and try again.
                </p>
              )}

              {!slotsError && !date && (
                <p className="mt-4 text-sm text-muted-foreground">
                  Open times appear here once you pick a day.
                </p>
              )}

              {!slotsError && date && (
                <div className="mt-5">
                  <div className="grid grid-cols-2 gap-2.5">
                    {daySlots.length > 0 ? (
                      daySlots.map((slot) => {
                        const isChosen = time === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            aria-pressed={isChosen}
                            onClick={() => setTime(slot)}
                            className={
                              isChosen
                                ? "taffy-cta px-4 py-2.5 text-sm"
                                : "taffy-secondary px-4 py-2.5 text-sm"
                            }
                          >
                            {formatSlot(slot)}
                          </button>
                        );
                      })
                    ) : (
                      <p className="col-span-2 text-sm text-muted-foreground">
                        No open times on this day. Try another date.
                      </p>
                    )}
                  </div>

                  {daySlots.length > 0 && (
                    <p className="mt-3 text-xs text-muted-foreground">
                      Times shown in {getTimezone()}.
                    </p>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={!date || !time || submitting}
                className="taffy-cta mt-auto w-full px-6 py-3.5 text-sm disabled:pointer-events-none disabled:opacity-40"
              >
                {submitting ? "Booking…" : "Book my call"}
              </button>
            </div>
          </div>

          {submitError && (
            <p className="text-sm text-destructive">
              That booking didn&apos;t go through. Please try again or pick another time.
            </p>
          )}

          <p className="text-center text-xs text-muted-foreground">
            No pitch deck. 15 minutes. You leave with a next step either way.
          </p>
        </form>
      )}

      {/* STEP 3 — Confirmation */}
      {step === 3 && (
        <div className="flex flex-col items-center py-10 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-success/15 text-success">
            <Check className="h-6 w-6" />
          </span>
          <h2 className="mt-6 text-3xl font-semibold tracking-tight text-foreground">
            You&apos;re <span className="font-serif font-normal italic">booked in</span>
          </h2>
          <p className="mt-3 max-w-sm text-muted-foreground">
            {selectedLabel}. We&apos;ll confirm the details at {form.email}.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="taffy-secondary mt-8 px-6 py-3 text-sm"
          >
            Book another time
          </button>
        </div>
      )}
    </div>
  );
}

function Stepper({ step }: { step: Step }) {
  const items = ["Your details", "Pick a time"];

  return (
    <ol className="mb-8 flex flex-wrap items-center gap-2">
      {items.map((label, index) => {
        const number = index + 1;
        const done = step > number;
        const active = step === number;

        return (
          <li key={label} className="flex items-center gap-2">
            <span
              className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium ${
                active
                  ? "border-foreground bg-foreground text-background"
                  : done
                    ? "border-border bg-card text-foreground"
                    : "border-border bg-card text-muted-foreground"
              }`}
            >
              {done ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <span className="font-serif italic">{number}</span>
              )}
              {label}
            </span>
            {index < items.length - 1 && <span className="h-px w-6 bg-border" />}
          </li>
        );
      })}
    </ol>
  );
}
