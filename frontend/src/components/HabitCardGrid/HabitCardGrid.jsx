import { Flame, Zap } from "lucide-react";

const HabitCardGrid = ({ habit, onDayToggle, isSelected, onSelect }) => {
  const isoToday = () => {
    const g = new Date().getDay();
    return ((g + 6) % 7) + 1;
  };

  const today = isoToday();
  const currentWeekDays = Array.from({ length: 7 }, (_, i) => i + 1);

  const handleDayClick = (day, e) => {
    e.stopPropagation();
    const isFuture = day > today;
    if (isFuture) return;

    const isCompleted = habit.days.includes(day);
    const newDays = isCompleted
      ? habit.days.filter((d) => d !== day)
      : [...habit.days, day];

    const newChecks = newDays.length;
    const newStreak = calculateStreak(newDays);

    onDayToggle(habit.id, day, !isCompleted, {
      streak: newStreak,
      checks: newChecks,
      completedDays: newDays,
    });
  };

  const calculateStreak = (days) => {
    const sortedDays = [...days].sort((a, b) => a - b);
    let streak = 0;
    const todayValue = isoToday();

    for (let i = todayValue; i >= 1; i--) {
      if (sortedDays.includes(i)) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  };

  return (
    <div
      onClick={onSelect}
      className={`bg-white rounded-2xl p-6 shadow-sm border transition-all cursor-pointer ${
        isSelected
          ? "border-blue-500 shadow-md ring-2 ring-blue-100"
          : "border-gray-100 hover:shadow-md hover:border-gray-200"
      }`}
    >
      <div className="flex flex-col items-center mb-4">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mb-3"
          style={{ backgroundColor: habit.color || "#E3F2FD" }}
        >
          <img
            src={habit.pic}
            alt={habit.name}
            className="w-10 h-10 object-contain"
          />
        </div>
        <h3 className="text-lg font-semibold text-gray-800 text-center line-clamp-1">
          {habit.name}
        </h3>
        {(habit.paused || habit.archived) && (
          <span
            className={`text-xs px-2 py-0.5 rounded-full mt-1 ${
              habit.paused
                ? "bg-yellow-100 text-yellow-700"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            {habit.paused ? "Paused" : "Archived"}
          </span>
        )}
      </div>

      <div className="flex items-center justify-center space-x-4 mb-4 text-sm text-gray-500">
        <span className="flex items-center">
          <Flame
            size={16}
            className="mr-1"
            color={habit.streak > 0 ? "#FF6B6B" : "#9CA3AF"}
          />
          {habit.streak}
        </span>
        <span className="flex items-center">
          <Zap
            size={16}
            className="mr-1"
            color={habit.checks > 0 ? "#3B82F6" : "#9CA3AF"}
          />
          {habit.checks}
        </span>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {currentWeekDays.map((day) => {
          const isCompleted = habit.days.includes(day);
          const isFuture = day > today;

          return (
            <button
              key={day}
              onClick={(e) => handleDayClick(day, e)}
              disabled={isFuture || habit.paused || habit.archived}
              className={`aspect-square rounded-full flex items-center justify-center transition-all text-xs ${
                isCompleted
                  ? "bg-blue-500 text-white shadow-sm hover:bg-blue-600"
                  : isFuture || habit.paused || habit.archived
                  ? "bg-gray-100 text-gray-300 cursor-not-allowed"
                  : "bg-gray-100 text-gray-400 hover:bg-gray-200 cursor-pointer"
              }`}
            >
              {isCompleted && (
                <svg
                  className="w-3 h-3"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default HabitCardGrid;
