import { useState } from "react";
import { useHabits } from "../../contexts/HabitContext";
import HabitCard from "../../components/HabitCard/HabitCard";
import HabitCardGrid from "../../components/HabitCardGrid/HabitCardGrid";
import AddHabitModal from "../../components/AddHabitModal/AddHabitModal";
import HabitDetail from "../../components/HabitDetail/HabitDetail";
import { Plus, Grid3x3, List, Filter, Download } from "lucide-react";

const Dashboard = () => {
  const {
    habits,
    availableIcons,
    categories,
    addHabit,
    updateHabit,
    deleteHabit,
    selectedHabit,
    setSelectedHabit,
    viewMode,
    setViewMode,
    filter,
    setFilter,
    sortBy,
    setSortBy,
    getFilteredHabits,
    exportData,
  } = useHabits();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const filteredHabits = getFilteredHabits();

  const handleDayToggle = (habitId, day, isChecked, stats) => {
    const habit = habits.find((h) => h.id === habitId);
    updateHabit(habitId, {
      streak: stats.streak,
      checks: stats.checks,
      days: stats.completedDays,
      lastCompletedDate: new Date().toISOString().split("T")[0],
      bestStreak: Math.max(stats.streak, habit?.bestStreak || 0),
      totalCompleted: (habit?.totalCompleted || 0) + (isChecked ? 1 : -1),
    });
  };

  const handleHabitSelect = (habit) => {
    setSelectedHabit(selectedHabit?.id === habit.id ? null : habit);
  };

  const handleDeleteHabit = (habitId) => {
    if (window.confirm("Are you sure you want to delete this habit?")) {
      deleteHabit(habitId);
    }
  };

  const toggleViewMode = () => {
    setViewMode(viewMode === "list" ? "grid" : "list");
  };

  const totalActiveHabits = habits.filter(
    (h) => !h.archived && !h.paused
  ).length;
  const totalStreak = habits.reduce((sum, h) => sum + h.streak, 0);
  const avgCompletionRate =
    habits.length > 0
      ? Math.round(
          (habits.reduce((sum, h) => sum + h.checks / 7, 0) / habits.length) *
            100
        )
      : 0;

  return (
    <div className="min-h-screen bg-gray-50 pl-20">
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
            <p className="text-sm text-gray-500 mt-1">
              Track your daily habits
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`p-2 rounded-lg transition-colors ${
                showFilters
                  ? "bg-blue-100 text-blue-600"
                  : "hover:bg-gray-100 text-gray-600"
              }`}
              title="Filters"
            >
              <Filter size={20} />
            </button>
            <button
              onClick={toggleViewMode}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === "grid"
                  ? "bg-blue-100 text-blue-600"
                  : "hover:bg-gray-100 text-gray-600"
              }`}
              title={`Switch to ${viewMode === "list" ? "grid" : "list"} view`}
            >
              {viewMode === "list" ? <Grid3x3 size={20} /> : <List size={20} />}
            </button>
            <button
              onClick={exportData}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Export data"
            >
              <Download size={20} className="text-gray-600" />
            </button>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              <Plus size={20} />
              <span className="font-medium">New Habit</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <p className="text-gray-600 text-sm font-medium">Active Habits</p>
            <p className="text-4xl font-bold text-gray-800 mt-2">
              {totalActiveHabits}
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <p className="text-gray-600 text-sm font-medium">Total Streak</p>
            <p className="text-4xl font-bold text-blue-600 mt-2">
              {totalStreak}
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <p className="text-gray-600 text-sm font-medium">Avg Completion</p>
            <p className="text-4xl font-bold text-green-600 mt-2">
              {avgCompletionRate}%
            </p>
          </div>
        </div>

        {showFilters && (
          <div className="bg-white rounded-xl p-4 mb-6 shadow-sm border border-gray-100">
            <div className="grid grid-cols-4 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Category
                </label>
                <select
                  value={filter.category}
                  onChange={(e) =>
                    setFilter({ ...filter, category: e.target.value })
                  }
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Status
                </label>
                <select
                  value={filter.status}
                  onChange={(e) =>
                    setFilter({ ...filter, status: e.target.value })
                  }
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="paused">Paused</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Sort By
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                >
                  <option value="streak">Highest Streak</option>
                  <option value="name">Name (A-Z)</option>
                  <option value="lastCompleted">Last Completed</option>
                  <option value="category">Category</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">
                  &nbsp;
                </label>
                <button
                  onClick={() => {
                    setFilter({ category: "all", status: "all" });
                    setSortBy("streak");
                  }}
                  className="mt-1 w-full px-3 py-2 bg-gray-100 rounded-lg text-sm hover:bg-gray-200 transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div
            className={`${selectedHabit ? "lg:col-span-2" : "lg:col-span-3"}`}
          >
            {filteredHabits.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
                <p className="text-gray-500 mb-4">
                  No habits found. Create your first one!
                </p>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="px-6 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors font-medium"
                >
                  Create Habit
                </button>
              </div>
            ) : viewMode === "list" ? (
              <div className="space-y-3">
                {filteredHabits.map((habit) => (
                  <HabitCard
                    key={habit.id}
                    habit={habit}
                    onDayToggle={handleDayToggle}
                    isSelected={selectedHabit?.id === habit.id}
                    onSelect={() => handleHabitSelect(habit)}
                  />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredHabits.map((habit) => (
                  <HabitCardGrid
                    key={habit.id}
                    habit={habit}
                    onDayToggle={handleDayToggle}
                    isSelected={selectedHabit?.id === habit.id}
                    onSelect={() => handleHabitSelect(habit)}
                  />
                ))}
              </div>
            )}
          </div>

          {selectedHabit && (
            <div className="space-y-4">
              <HabitDetail
                habit={selectedHabit}
                onClose={() => setSelectedHabit(null)}
                onDelete={handleDeleteHabit}
              />
            </div>
          )}
        </div>
      </div>

      <AddHabitModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddHabit={addHabit}
        availableIcons={availableIcons}
        categories={categories}
      />
    </div>
  );
};

export default Dashboard;
