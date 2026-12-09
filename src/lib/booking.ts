export const BOOKING_SLOTS = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
] as const;

export const INTERESTS = [
  "AI Work Sprint",
  "AI Operations Manager",
  "AI Ops Workshop",
  "Not sure yet",
] as const;

export const TEAM_SIZES = ["Just me", "2–5 people", "6–20 people", "20+ people"] as const;

export type BookingPayload = {
  date: string;
  time: string;
  name: string;
  email: string;
  website: string;
  interest: string;
  teamSize: string;
  notes: string;
};

/** Weekdays only. Weekends are never bookable. */
export function isBookableDay(date: Date): boolean {
  const day = date.getDay();
  return day !== 0 && day !== 6;
}

/**
 * Placeholder until the calendar integration is connected.
 * Replace the body with the calendar booking call once it is wired up.
 */
export async function submitBooking(payload: BookingPayload): Promise<void> {
  void payload;
  await new Promise((resolve) => setTimeout(resolve, 600));
}
