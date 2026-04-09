import { buildDayGrid, toKey, isInRange } from "@/lib/dateUtils";
import DayCell from "./DayCell";

export default function CalendarGrid({ current, range, handleSelect }) {
  const days = buildDayGrid(
    current.getFullYear(),
    current.getMonth()
  );

  return (
    <div className="grid grid-cols-7 gap-2">
      {days.map((date) => {
        const key = toKey(date);

        return (
          <DayCell
            key={key}
            date={date}
            onClick={() => handleSelect(date)}
            isSelected={
              key === range.start ||
              key === range.end ||
              isInRange(key, range.start, range.end)
            }
          />
        );
      })}
    </div>
  );
}