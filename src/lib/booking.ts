export const CALENDAR_ID = "0u2Mzi6NJL4NfteNbjEB";
export const LOCATION_ID = "LHmMLBTTKCZVhTKmMjpJ";

const BOOKING_API_URL = "https://backend.leadconnectorhq.com";
const VIBE_API_URL = "https://backend.leadconnectorhq.com/vibe-ai";
const DAY_MS = 24 * 60 * 60 * 1000;

/** Registered custom field IDs for the booking questions. */
const CUSTOM_FIELD_IDS = {
  interest: "8TaHqvbDEhes7QOyQVi5",
  teamSize: "832izCa9RxhPLxfCtygT",
  startTimeline: "p1cJ3jc4zJ97E7stEQIZ",
} as const;

export const INTERESTS = [
  "AI Work Sprint",
  "AI Operations Manager",
  "AI Ops Workshop",
  "Not sure yet",
] as const;

export const TEAM_SIZES = ["Just me", "2–5 people", "6–20 people", "20+ people"] as const;

export const START_TIMELINES = [
  "ASAP",
  "Within 2 weeks",
  "Within a month",
  "Just exploring",
] as const;

export type BookingFormValues = {
  name: string;
  email: string;
  phone: string;
  startTimeline: string;
  interest: string;
  teamSize: string;
  notes: string;
};

/** Map of "yyyy-MM-dd" to ISO slot strings returned by the calendar. */
export type SlotsByDay = Record<string, string[]>;

const DAY_KEY = /^\d{4}-\d{2}-\d{2}$/;

export function getTimezone(): string {
  return Intl.DateTimeFormat().resolvedOptions().timeZone;
}

/** Weekdays only. Weekends are never bookable. */
export function isBookableDay(date: Date): boolean {
  const day = date.getDay();
  return day !== 0 && day !== 6;
}

/** Fetches open slots between two epoch-ms timestamps, clamped to today and a 31-day window. */
export async function fetchFreeSlots(startMs: number, endMs: number): Promise<SlotsByDay> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const startDate = Math.max(startMs, today.getTime());
  const endDate = Math.min(Math.max(endMs, startDate), startDate + 31 * DAY_MS);
  if (endDate <= startDate) return {};

  const params = new URLSearchParams({
    startDate: String(startDate),
    endDate: String(endDate),
    timezone: getTimezone(),
  });

  const response = await fetch(`${BOOKING_API_URL}/calendars/${CALENDAR_ID}/free-slots?${params}`);
  if (!response.ok) throw new Error("Failed to load availability");

  const data = (await response.json()) as Record<string, { slots?: string[] } | undefined>;
  const result: SlotsByDay = {};

  for (const [day, value] of Object.entries(data)) {
    if (DAY_KEY.test(day) && Array.isArray(value?.slots) && value.slots.length > 0) {
      result[day] = value.slots;
    }
  }

  return result;
}

/** Submits the booking with the chosen ISO slot and the visitor's details. */
export async function submitBooking(values: BookingFormValues, selectedSlot: string) {
  const [firstName = "", ...rest] = values.name.trim().split(/\s+/);
  const lastName = rest.join(" ") || "-";

  const customFields = [
    { id: CUSTOM_FIELD_IDS.interest, field_value: values.interest },
    { id: CUSTOM_FIELD_IDS.teamSize, field_value: values.teamSize },
    { id: CUSTOM_FIELD_IDS.startTimeline, field_value: values.startTimeline },
  ].filter((field) => field.field_value.length > 0);

  const response = await fetch(`${VIBE_API_URL}/booking/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      locationId: LOCATION_ID,
      calendarId: CALENDAR_ID,
      firstName,
      lastName,
      email: values.email,
      phone: values.phone,
      notes: values.notes,
      selectedSlot,
      selectedTimezone: getTimezone(),
      sessionId: crypto.randomUUID(),
      customFields,
    }),
  });

  if (!response.ok) throw new Error("Booking submission failed");
  return response.json();
}
