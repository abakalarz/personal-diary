import { DayPicker } from "react-day-picker";
import { toDate, fromDate } from "../utils/dates";

function Calendar({ entries, onSelect, onAddForDate }) {
  const datesWithEntries = entries.map((entry) => {
    return toDate(entry.date);
  });

  function handleDayClick(day) {
    const clickedDate = fromDate(day);
    const foundEntry = entries.find((entry) => entry.date === clickedDate);

    if (foundEntry) {
      onSelect(foundEntry);
    } else {
      onAddForDate(clickedDate);
    }
  }

  return (
    <section className="rounded-box border border-base-300 bg-base-100 p-3 shadow-sm">
      <div className="mb-3 flex items-center gap-2 px-1 text-primary">
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M3 10h18M8 3v4M16 3v4" />
        </svg>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-base-content/70">Calendar</h2>
      </div>

      <div className="flex justify-center">
        <DayPicker
          className="react-day-picker border-0! bg-transparent! shadow-none!"
          weekStartsOn={1}
          modifiers={{ hasEntry: datesWithEntries }}
          onDayClick={handleDayClick}
          modifiersClassNames={{
            hasEntry: "bg-secondary text-secondary-content rounded-full font-semibold",
          }}
        />
      </div>

      <div className="mt-3 flex items-center gap-2 border-t border-base-300 px-1 pt-3 text-xs uppercase tracking-widest text-base-content/60">
        <span className="h-3 w-3 rounded-full bg-secondary"></span>
        <span>Has an entry</span>
      </div>
    </section>
  );
}

export default Calendar;
