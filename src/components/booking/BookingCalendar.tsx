import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isBefore,
  isSameDay,
  isSameMonth,
  startOfDay,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { isBookableDay } from "@/lib/booking";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

type BookingCalendarProps = {
  month: Date;
  onMonthChange: (month: Date) => void;
  selected: Date | null;
  onSelect: (date: Date) => void;
  availableDays: Set<string>;
  loading: boolean;
};

export function BookingCalendar({
  month,
  onMonthChange,
  selected,
  onSelect,
  availableDays,
  loading,
}: BookingCalendarProps) {
  const today = startOfDay(new Date());

  const days = eachDayOfInterval({
    start: startOfWeek(month, { weekStartsOn: 1 }),
    end: endOfWeek(endOfMonth(month), { weekStartsOn: 1 }),
  });

  const canGoBack = isBefore(startOfMonth(today), month);

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-lg font-semibold tracking-tight text-foreground">
          {format(month, "MMMM")}{" "}
          <span className="font-serif text-xl font-normal italic text-muted-foreground">
            {format(month, "yyyy")}
          </span>
        </h3>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous month"
            disabled={!canGoBack}
            onClick={() => onMonthChange(addMonths(month, -1))}
            className="taffy-secondary h-9 w-9 p-0 disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next month"
            onClick={() => onMonthChange(addMonths(month, 1))}
            className="taffy-secondary h-9 w-9 p-0"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 text-center text-xs font-medium text-muted-foreground">
        {WEEKDAYS.map((weekday) => (
          <div key={weekday} className="py-2">
            {weekday}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-1.5">
        {days.map((day) => {
          if (!isSameMonth(day, month)) {
            return <div key={day.toISOString()} />;
          }

          const past = isBefore(day, today);
          const open = availableDays.has(format(day, "yyyy-MM-dd"));
          const disabled = past || !isBookableDay(day) || !open;
          const isSelected = selected !== null && isSameDay(day, selected);
          const isToday = isSameDay(day, today);

          let stateClass: string;
          if (isSelected) {
            stateClass = "taffy-cta p-0 font-semibold";
          } else if (disabled) {
            stateClass = "cursor-not-allowed text-muted-foreground/40";
          } else {
            stateClass = `font-medium text-foreground hover:bg-secondary ${
              isToday ? "ring-1 ring-border" : ""
            }`;
          }

          return (
            <button
              key={day.toISOString()}
              type="button"
              disabled={disabled}
              aria-pressed={isSelected}
              aria-label={format(day, "EEEE, MMMM d")}
              onClick={() => onSelect(day)}
              className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full text-sm transition-all ${stateClass}`}
            >
              {format(day, "d")}
            </button>
          );
        })}
      </div>

      <p className="mt-5 text-xs text-muted-foreground">
        {loading ? "Checking availability…" : "Pick an open day to see times."}
      </p>
    </div>
  );
}
