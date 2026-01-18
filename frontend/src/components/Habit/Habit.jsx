import { Flame, Zap } from "lucide-react";
import { useEffect, useState } from "react";

const Habit = ({
  checks = 0,
  streak = 0,
  days = [],
  pic = "",
  name = "",
  onDayToggle = null,
}) => {
  const [color, setColor] = useState({ flame: "#c0bfbc", zap: "#c0bfbc" });
  const [checkboxes, setCheckboxes] = useState([
    false,
    false,
    false,
    false,
    false,
    false,
    false,
  ]);

  useEffect(() => {
    // Coerce props to numbers to avoid comparisons with undefined/null
    const checksNum = Number(checks) || 0;
    const streakNum = Number(streak) || 0;

    setColor({
      // Flame represents streak (consecutive days) 🔥
      flame:
        streakNum >= 1 ? (streakNum >= 5 ? "#ff4500" : "#ff8c00") : "#c0bfbc",
      // Zap represents total checks/days completed ⚡
      zap: checksNum >= 1 ? "#ffbf00" : "#c0bfbc",
    });
  }, [streak, checks]);

  useEffect(() => {
    // Initialize checkboxes from props.days (expects numbers 1-7)
    const init = [false, false, false, false, false, false, false];
    if (Array.isArray(days)) {
      days.forEach((d) => {
        if (d >= 1 && d <= 7) init[d - 1] = true;
      });
    }
    setCheckboxes(init);
  }, [days]);

  const isoToday = () => {
    // ISO-like mapping Monday=1 ... Sunday=7
    const g = new Date().getDay(); // 0 (Sun) .. 6 (Sat)
    return ((g + 6) % 7) + 1;
  };

  const calculateStreak = (updatedCheckboxes) => {
    const today = isoToday();
    let currentStreak = 0;

    // Count backwards from today to find consecutive completed days
    for (let i = today; i >= 1; i--) {
      if (updatedCheckboxes[i - 1]) {
        currentStreak++;
      } else {
        break; // Stop at first unchecked day
      }
    }

    // If we reached Monday (day 1) and still have streak, check previous week
    if (currentStreak === today) {
      for (let i = 7; i > today; i--) {
        if (updatedCheckboxes[i - 1]) {
          currentStreak++;
        } else {
          break;
        }
      }
    }

    return currentStreak;
  };

  const calculateTotalChecks = (updatedCheckboxes) => {
    // Count all completed days in the week
    return updatedCheckboxes.filter(Boolean).length;
  };

  const handleToggle = (day) => {
    const today = isoToday();
    const yesterday = today === 1 ? 7 : today - 1;
    const isClickable = day === today || day === yesterday;
    if (!isClickable) return;

    setCheckboxes((prev) => {
      const next = [...prev];
      next[day - 1] = !next[day - 1];

      // Calculate new streak and checks
      const newStreak = calculateStreak(next);
      const newChecks = calculateTotalChecks(next);

      // Call parent callback with updated data
      if (typeof onDayToggle === "function") {
        onDayToggle(day, next[day - 1], {
          streak: newStreak,
          checks: newChecks,
          completedDays: next
            .map((checked, idx) => (checked ? idx + 1 : null))
            .filter(Boolean),
        });
      }

      return next;
    });
  };

  return (
    <div className="m-2 bg-white rounded-xl shadow flex justify-between">
      <div className="py-2 px-3 flex items-center space-x-4">
        <div className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full overflow-hidden border border-gray-300">
          <img
            className="scale-120"
            src={pic || "https://via.placeholder.com/36"}
            alt={`${name} icon`}
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/36";
            }}
          />
        </div>

        <div>
          <p className="font-medium">{name || "Unnamed Habit"}</p>
          <div className="flex space-x-2 text-xs text-gray-500">
            <p className="flex items-center space-x-0.5">
              <Flame size={16} color={color.flame} strokeWidth={2.5} />
              <span>{streak} Streak</span>
            </p>
            <p className="flex items-center space-x-0.5">
              <Zap size={16} color={color.zap} strokeWidth={2} />
              <span>
                {checks} Day{checks !== 1 ? "s" : ""}
              </span>
            </p>
          </div>
        </div>
      </div>
      <div className="py-2 px-3 flex items-center">
        <div className="flex space-x-1">
          {[1, 2, 3, 4, 5, 6, 7].map((day) => {
            const today = isoToday();
            const yesterday = today === 1 ? 7 : today - 1;
            const isClickable = day === today || day === yesterday;
            const isFuture = day > today;
            const checked = isFuture ? false : !!checkboxes[day - 1];

            const baseClass = checked
              ? "w-6 h-6 bg-blue-500 hover:bg-blue-600 rounded-full text-white flex items-center justify-center text-xs font-semibold transition-colors"
              : "w-6 h-6 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center text-xs transition-colors";

            const cursorClass = isClickable
              ? " cursor-pointer"
              : " cursor-default opacity-60";

            return (
              <button
                key={day}
                type="button"
                onClick={() => handleToggle(day)}
                disabled={!isClickable}
                aria-pressed={checked}
                aria-label={`Day ${day}`}
                title={
                  isFuture
                    ? "Future day — cannot set"
                    : isClickable
                    ? day === today
                      ? "Toggle today"
                      : "Toggle yesterday"
                    : "Past day — read-only"
                }
                className={baseClass + cursorClass}
              >
                {checked ? "✓" : ""}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Habit;
