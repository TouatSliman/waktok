import { useHabits } from "../../contexts/HabitContext";
import { TrendingUp, Calendar, Target, Zap } from "lucide-react";

const Statistics = () => {
  const { habits, getHabitAnalytics } = useHabits();

  const totalStats = {
    totalHabits: habits.length,
    activeHabits: habits.filter((h) => !h.archived && !h.paused).length,
    totalStreak: habits.reduce((sum, h) => sum + h.streak, 0),
    totalCompleted: habits.reduce((sum, h) => sum + h.totalCompleted, 0),
    avgCompletion:
      habits.length > 0
        ? Math.round(
            (habits.reduce((sum, h) => sum + h.checks / 7, 0) / habits.length) *
              100
          )
        : 0,
  };

  const habitAnalytics = habits.map((h) => ({
    ...h,
    analytics: getHabitAnalytics(h.id),
  }));

  const topPerformers = habitAnalytics
    .filter((h) => !h.archived)
    .sort((a, b) => b.analytics.completionRate - a.analytics.completionRate)
    .slice(0, 5);

  const categoryBreakdown = habits.reduce((acc, h) => {
    const existing = acc.find((c) => c.category === h.category);
    if (existing) {
      existing.count++;
      existing.streak += h.streak;
    } else {
      acc.push({ category: h.category, count: 1, streak: h.streak });
    }
    return acc;
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pl-20">
      <div className="p-8">
        <h1 className="text-3xl font-bold text-gray-800">Statistics</h1>
        <p className="text-gray-500 text-sm mb-6">
          Your habit performance overview
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-100 rounded-xl p-6 border border-gray-100">
            <div className="flex items-center justify-between ">
              <div>
                <p className="text-gray-500 font-extrabold text-lg">
                  Total Habits
                </p>
                <p className="text-3xl font-bold text-blue-600">
                  {totalStats.totalHabits}
                </p>
              </div>
              <Target size={62} className="text-blue-200" />
            </div>
          </div>
          <div className="bg-green-100 rounded-xl p-6 border bg-cover border-gray-100 ">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 font-extrabold text-lg">Active</p>
                <p className="text-3xl font-bold text-green-600">
                  {totalStats.activeHabits}
                </p>
              </div>
              <Zap size={62} className="text-green-200" />
            </div>
          </div>
          <div className="bg-red-100 rounded-xl p-6 border bg-cover border-gray-100 ">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 font-extrabold text-lg">
                  Total Streak
                </p>
                <p className="text-3xl font-bold text-red-600">
                  {totalStats.totalStreak}
                </p>
              </div>
              <Calendar size={62} className="text-red-200" />
            </div>
          </div>
          <div className="bg-purple-100 rounded-xl p-6 border bg-cover border-gray-100 ">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 font-extrabold text-lg">
                  Completion
                </p>
                <p className="text-3xl font-bold text-purple-600">
                  {totalStats.avgCompletion}%
                </p>
              </div>
              <TrendingUp size={62} className="text-purple-200" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 mb-6">
          <h2 className="text-xl font-bold text-gray-500 mb-4">
            Top Performers
          </h2>
          <div className="space-y-3">
            {topPerformers.map((habit, idx) => (
              <div
                key={habit.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-2xl font-bold text-gray-400">
                    #{idx + 1}
                  </span>
                  <img src={habit.pic} alt={habit.name} className="w-8 h-8" />
                  <div>
                    <p className="font-medium text-gray-800">{habit.name}</p>
                    <p className="text-sm text-gray-500">
                      {habit.analytics.completionRate}% completion rate
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600">
                    {habit.streak}
                  </p>
                  <p className="text-sm text-gray-500">day streak</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-500 mb-4">By Category</h2>
          <div className="space-y-3">
            {categoryBreakdown.map((cat) => (
              <div
                key={cat.category}
                className="flex items-center justify-between"
              >
                <span className="text-gray-700 font-medium">
                  {cat.category}
                </span>
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-600">
                    {cat.count} habits
                  </span>
                  <span className="text-lg font-bold text-blue-600">
                    {cat.streak} streak
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
