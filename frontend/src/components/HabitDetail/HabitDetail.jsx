import { X, Trash2, Pause, Play, Archive, MessageSquare } from "lucide-react";
import { useState } from "react";
import { useHabits } from "../../contexts/HabitContext";
import StatsWidget from "../StatsWidget/StatsWidget";
import MiniCalendar from "../MiniCalendar/MiniCalendar";

const HabitDetail = ({ habit, onClose, onDelete }) => {
  const {
    updateHabit,
    pauseHabit,
    resumeHabit,
    archiveHabit,
    addNote,
    getHabitAnalytics,
  } = useHabits();
  const [showNotes, setShowNotes] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [noteMood, setNoteMood] = useState("neutral");
  const [noteDuration, setNoteDuration] = useState("");
  const analytics = getHabitAnalytics(habit.id);

  const moodEmojis = {
    happy: "😊",
    energized: "⚡",
    focused: "🎯",
    relaxed: "😌",
    neutral: "😐",
    tired: "😴",
    frustrated: "😤",
  };

  const badgeInfo = {
    "7day_streak": { emoji: "🔥", label: "7 Day Streak" },
    "30day_milestone": { emoji: "📈", label: "30 Day Milestone" },
    habit_formed: { emoji: "⭐", label: "Habit Formed (66 Days)" },
    century: { emoji: "💯", label: "Century (100 Days)" },
  };

  const handleAddNote = () => {
    if (noteText.trim()) {
      addNote(
        habit.id,
        new Date().toISOString().split("T")[0],
        noteText,
        noteMood,
        noteDuration
      );
      setNoteText("");
      setNoteMood("neutral");
      setNoteDuration("");
    }
  };

  if (!habit) return null;

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">{habit.name}</h2>
          <div className="flex items-center space-x-2">
            {!habit.archived && (
              <>
                {habit.paused ? (
                  <button
                    onClick={() => resumeHabit(habit.id)}
                    className="p-2 hover:bg-green-50 rounded-lg transition-colors"
                    title="Resume habit"
                  >
                    <Play size={18} className="text-green-600" />
                  </button>
                ) : (
                  <button
                    onClick={() => pauseHabit(habit.id)}
                    className="p-2 hover:bg-yellow-50 rounded-lg transition-colors"
                    title="Pause habit"
                  >
                    <Pause size={18} className="text-yellow-600" />
                  </button>
                )}
                <button
                  onClick={() => archiveHabit(habit.id)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Archive habit"
                >
                  <Archive size={18} className="text-gray-600" />
                </button>
              </>
            )}
            <button
              onClick={() => onDelete(habit.id)}
              className="p-2 hover:bg-red-50 rounded-lg transition-colors"
              title="Delete habit"
            >
              <Trash2 size={18} className="text-red-500" />
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X size={20} className="text-gray-600" />
            </button>
          </div>
        </div>

        <div className="flex justify-center items-center space-x-4">
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: habit.color }}
          >
            <img
              src={habit.pic}
              alt={habit.name}
              className="w-12 h-12 object-contain"
            />
          </div>
          <div>
            <p className="text-sm text-gray-600">Status</p>
            <p
              className={`text-lg font-bold ${
                habit.archived
                  ? "text-gray-600"
                  : habit.paused
                  ? "text-yellow-600"
                  : "text-green-600"
              }`}
            >
              {habit.archived ? "Archived" : habit.paused ? "Paused" : "Active"}
            </p>
          </div>
        </div>

        {habit.description && (
          <p className="text-sm text-gray-600 mt-4 text-center">
            {habit.description}
          </p>
        )}
      </div>

      {habit.badges && habit.badges.length > 0 && (
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">
            Achievements
          </h3>
          <div className="flex flex-wrap gap-2">
            {habit.badges.map((badge) => (
              <div
                key={badge}
                className="bg-yellow-50 border border-yellow-200 rounded-lg px-3 py-2 flex items-center space-x-2"
              >
                <span className="text-xl">{badgeInfo[badge]?.emoji}</span>
                <span className="text-sm font-medium text-gray-700">
                  {badgeInfo[badge]?.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {analytics && (
        <div className="grid grid-cols-2 gap-3">
          <StatsWidget
            icon="✅"
            label="Completion Rate"
            value={analytics.completionRate}
            unit="%"
          />
          <StatsWidget
            icon="⚡"
            label="Total Completed"
            value={habit.totalCompleted}
            unit=""
          />
          <StatsWidget
            icon="🎯"
            label="Progress"
            value={analytics.progressToTarget}
            unit="%"
          />
          <StatsWidget
            icon="🔥"
            label="Best Streak"
            value={habit.bestStreak}
            unit="Days"
          />
        </div>
      )}

      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Details</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Category:</span>
            <span className="font-semibold text-gray-800">
              {habit.category}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Priority:</span>
            <span
              className={`font-semibold ${
                habit.priority === "high"
                  ? "text-red-600"
                  : habit.priority === "medium"
                  ? "text-yellow-600"
                  : "text-green-600"
              }`}
            >
              {habit.priority.charAt(0).toUpperCase() + habit.priority.slice(1)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Difficulty:</span>
            <span className="font-semibold text-gray-800">
              {habit.difficulty.charAt(0).toUpperCase() +
                habit.difficulty.slice(1)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Target:</span>
            <span className="font-semibold text-gray-800">
              {habit.targetDays} days
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Last Completed:</span>
            <span className="font-semibold text-gray-800">
              {habit.lastCompletedDate || "Never"}
            </span>
          </div>
        </div>
      </div>

      {habit.reminders && habit.reminders.length > 0 && (
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">
            Reminders
          </h3>
          <div className="flex flex-wrap gap-2">
            {habit.reminders.map((time) => (
              <div
                key={time}
                className="bg-blue-100 text-blue-700 text-sm px-3 py-1 rounded-full"
              >
                🔔 {time}
              </div>
            ))}
          </div>
        </div>
      )}

      <MiniCalendar habit={habit} />

      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <button
          onClick={() => setShowNotes(!showNotes)}
          className="flex items-center space-x-2 w-full font-semibold text-gray-700 mb-3"
        >
          <MessageSquare size={18} />
          <span>Notes & Reflections ({habit.notes?.length || 0})</span>
        </button>

        {showNotes && (
          <>
            <div className="mb-4 p-3 bg-gray-50 rounded-lg space-y-3">
              <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="How did it go today?"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="3"
              />
              <div className="flex space-x-2">
                <select
                  value={noteMood}
                  onChange={(e) => setNoteMood(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  {Object.entries(moodEmojis).map(([key, emoji]) => (
                    <option key={key} value={key}>
                      {emoji} {key}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  value={noteDuration}
                  onChange={(e) => setNoteDuration(e.target.value)}
                  placeholder="Minutes"
                  className="w-24 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
              <button
                onClick={handleAddNote}
                className="w-full px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm font-medium"
              >
                Add Note
              </button>
            </div>

            <div className="space-y-2 max-h-48 overflow-y-auto">
              {habit.notes && habit.notes.length > 0 ? (
                habit.notes
                  .slice()
                  .reverse()
                  .map((note, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-gray-50 rounded-lg text-sm"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-lg">
                            {moodEmojis[note.mood]}
                          </span>
                          <span className="text-gray-600">{note.date}</span>
                          {note.duration && (
                            <span className="text-gray-600">
                              • {note.duration} min
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="text-gray-700 mt-2">{note.text}</p>
                    </div>
                  ))
              ) : (
                <p className="text-center text-gray-500 text-sm py-4">
                  No notes yet
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default HabitDetail;
