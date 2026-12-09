import { useEffect, useMemo, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { endOfMonth, format, startOfMonth } from "date-fns";
import { ArrowLeft, Check, Lock } from "lucide-react";
import { BookingCalendar } from "./BookingCalendar";
import { INTERESTS, TEAM_SIZES, fetchFreeSlots, getTimezone, submitBooking } from "@/lib/booking";
import type { BookingFormValues, SlotsByDay } from "@/lib/booking";

type Step = 1 | 2 | 3;

const EMPTY_FORM: BookingFormValues = {
  name: "",
  email: "",
  phone: "",
  website: "",
  interest: "",
  teamSize: "",
  notes: "",
};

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
  const [form, setForm] = useState<BookingFormValues>(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const availableDays = useMemo(() => new Set(Object.keys(slotsByDay)), [slotsByDay]);

  // Times stay blurred until the visitor enters their name.
  const unlocked = form.name.trim().length > 0;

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
      setForm((current) => ({ ...current, [key]: e.target.value }));

  const handlePickDay = (day: Date) => {
    setDate(day);
    setTime(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!date || !time) return;

    setSubmitting(true);
    setSubmitError(false);
    try {
      await submitBooking(form, time);
      // Remove the booked slot locally so it can't be picked again this session.
      const key = dayKey(date);
      setSlotsByDay((prev) => ({
        ...prev,
        [key]: (prev[key] ?? []).filter((slot) => slot !== time),
      }));
      setStep(3);
    } catch {
      setSubmitError(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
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

      {step === 1 && (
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
              <>
                {/* Name gate — times stay blurred until a name is entered. */}
                <label className={`${labelClass} mt-4`}>
                  Your name
                  <input
                    type="text"
                    value={form.name}
                    onChange={setField("name")}
                    placeholder="Type your name to unlock times"
                    className={inputClass}
                    autoComplete="name"
                  />
                </label>

                <div className="relative mt-5">
                  <div
                    className={`grid grid-cols-2 gap-2.5 transition-all duration-300 ${
                      unlocked ? "" : "pointer-events-none select-none blur-[6px]"
                    }`}
                    aria-hidden={!unlocked}
                  >
                    {daySlots.length > 0 ? (
                      daySlots.map((slot) => {
                        const isChosen = time === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            aria-pressed={isChosen}
                            disabled={!unlocked}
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

                  {!unlocked && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-2xl bg-card/40 text-center backdrop-blur-[1px]">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-muted-foreground">
                        <Lock className="h-4 w-4" />
                      </span>
                      <p className="max-w-[14rem] text-xs font-medium text-muted-foreground">
                        Enter your name above to reveal open times.
                      </p>
                    </div>
                  )}
                </div>

                {unlocked && daySlots.length > 0 && (
                  <p className="mt-3 text-xs text-muted-foreground">
                    Times shown in {getTimezone()}.
                  </p>
                )}
              </>
            )}

            <button
              type="button"
              disabled={!date || !time}
              onClick={() => setStep(2)}
              className="taffy-cta mt-auto w-full px-6 py-3.5 text-sm disabled:pointer-events-none disabled:opacity-40"
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-secondary px-4 py-3">
            <p className="text-sm">
              <span className="text-muted-foreground">Your call:</span>{" "}
              <span className="font-semibold text-foreground">{selectedLabel}</span>
            </p>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Change time
            </button>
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
              Website or sales page
              <input
                type="text"
                value={form.website}
                onChange={setField("website")}
                placeholder="yourbusiness.com"
                className={inputClass}
              />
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
              <select value={form.teamSize} onChange={setField("teamSize")} className={inputClass}>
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
              rows={4}
              value={form.notes}
              onChange={setField("notes")}
              placeholder="What you sell, what takes up your time, what you've tried so far…"
              className={`${inputClass} resize-none`}
            />
          </label>

          {submitError && (
            <p className="text-sm text-destructive">
              That booking didn&apos;t go through. Please try again or pick another time.
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="taffy-cta w-full px-6 py-3.5 text-sm disabled:opacity-60"
          >
            {submitting ? "Booking…" : "Book my call"}
          </button>
          <p className="text-center text-xs text-muted-foreground">
            No pitch deck. 15 minutes. You leave with a next step either way.
          </p>
        </form>
      )}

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
  const items = ["Pick a time", "Your details"];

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
