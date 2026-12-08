import { DayPicker } from "react-day-picker";
import { toDate, fromDate } from "../utils/dates";

function Calendar({ entries, onSelect }) {
  const datesWithEntries = entries.map((entry) => {
    return toDate(entry.date);
  });

  function handleDayClick(day) {
    const clickedDate = fromDate(day);
    const foundEntry = entries.find((entry) => entry.date === clickedDate);
    if (foundEntry) {
      onSelect(foundEntry);
    }
  }

  return (
    <div className="bg-base-100 rounded-box p-2 shadow w-fit">
      <DayPicker
        className="react-day-picker"
        modifiers={{ hasEntry: datesWithEntries }}
        onDayClick={handleDayClick}
        modifiersClassNames={{
          hasEntry: "bg-primary text-primary-content rounded-full",
        }}
      />
    </div>
  );
}

export default Calendar;
