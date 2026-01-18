import { createContext, useContext, useState, useCallback, useEffect } from "react";
import muscle from "../assets/muscle.png";
import obook from "../assets/open-book.png";
import pills from "../assets/pills.png";
import yoga from "../assets/yoga.png";
import book from "../assets/book.png";
import water from "../assets/water-bottle.png";
import tooth from "../assets/tooth.png";
import sleep from "../assets/bed-pillows.png";

const HabitContext = createContext();

export const useHabits = () => {
  const context = useContext(HabitContext);
  if (!context) {
    throw new Error("useHabits must be used within HabitProvider");
  }
  return context;
};

export const HabitProvider = ({ children }) => {
  const [habits, setHabits] = useState([
    {
      id: 1,
      pic: obook,
      name: "Read",
      description: "Read for at least 30 minutes daily",
      checks: 0,
      streak: 0,
      bestStreak: 0,
      days: [],
      color: "#E3F2FD",
      category: "Learning",
      frequency: "daily",
      specificDays: [1, 2, 3, 4, 5, 6, 7],
      reminders: ["19:00"],
      notes: [],
      mood: {},
      difficulty: "medium",
      priority: "medium",
      targetDays: 66,
      createdAt: new Date().toISOString(),
      archived: false,
      paused: false,
      pausedAt: null,
      badges: [],
      totalCompleted: 0,
      lastCompletedDate: null,
    },
    {
      id: 2,
      pic: muscle,
      name: "Exercise",
      description: "Workout for 45 minutes",
      checks: 4,
      streak: 10,
      bestStreak: 10,
      days: [1, 2, 3, 4],
      color: "#F3E5F5",
      category: "Health",
      frequency: "daily",
      specificDays: [1, 2, 3, 4, 5, 6, 7],
      reminders: ["06:00", "18:00"],
      notes: [
        { date: "2026-01-13", text: "Great workout!", mood: "energized", duration: 45 },
      ],
      mood: { "2026-01-13": "energized" },
      difficulty: "hard",
      priority: "high",
      targetDays: 66,
      createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      archived: false,
      paused: false,
      badges: ["7day_streak"],
      totalCompleted: 40,
      lastCompletedDate: "2026-01-13",
    },
    {
      id: 3,
      pic: pills,
      name: "Meditate",
      description: "10 minutes of mindfulness",
      checks: 6,
      streak: 8,
      bestStreak: 12,
      days: [1, 3, 5, 7],
      color: "#FFF3E0",
      category: "Mental Health",
      frequency: "daily",
      specificDays: [1, 2, 3, 4, 5, 6, 7],
      reminders: ["07:00"],
      notes: [],
      mood: {},
      difficulty: "easy",
      priority: "high",
      targetDays: 66,
      createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      archived: false,
      paused: false,
      badges: ["7day_streak"],
      totalCompleted: 25,
      lastCompletedDate: "2026-01-14",
    },
    {
      id: 4,
      pic: yoga,
      name: "Yoga",
      description: "Morning yoga routine",
      checks: 2,
      streak: 3,
      bestStreak: 5,
      days: [2, 4],
      color: "#E8F5E9",
      category: "Fitness",
      frequency: "daily",
      specificDays: [1, 2, 3, 4, 5, 6, 7],
      reminders: ["06:30"],
      notes: [],
      mood: {},
      difficulty: "medium",
      priority: "medium",
      targetDays: 66,
      createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
      archived: false,
      paused: false,
      badges: [],
      totalCompleted: 18,
      lastCompletedDate: "2026-01-12",
    },
    {
      id: 5,
      pic: book,
      name: "Journal",
      description: "Daily journaling practice",
      checks: 5,
      streak: 7,
      bestStreak: 14,
      days: [1, 2, 3, 4, 5],
      color: "#FCE4EC",
      category: "Self-care",
      frequency: "daily",
      specificDays: [1, 2, 3, 4, 5, 6, 7],
      reminders: ["21:00"],
      notes: [],
      mood: {},
      difficulty: "easy",
      priority: "medium",
      targetDays: 66,
      createdAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
      archived: false,
      paused: false,
      badges: ["7day_streak"],
      totalCompleted: 30,
      lastCompletedDate: "2026-01-13",
    },
    {
      id: 6,
      pic: water,
      name: "Drink Water",
      description: "8 glasses of water",
      checks: 7,
      streak: 15,
      bestStreak: 20,
      days: [1, 2, 3, 4, 5, 6, 7],
      color: "#E1F5FE",
      category: "Health",
      frequency: "daily",
      specificDays: [1, 2, 3, 4, 5, 6, 7],
      reminders: ["08:00", "12:00", "16:00", "20:00"],
      notes: [],
      mood: {},
      difficulty: "easy",
      priority: "high",
      targetDays: 66,
      createdAt: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000).toISOString(),
      archived: false,
      paused: false,
      badges: ["7day_streak"],
      totalCompleted: 60,
      lastCompletedDate: "2026-01-14",
    },
    {
      id: 7,
      pic: tooth,
      name: "Floss",
      description: "Floss teeth before bed",
      checks: 3,
      streak: 0,
      bestStreak: 8,
      days: [2, 4, 6],
      color: "#F1F8E9",
      category: "Self-care",
      frequency: "daily",
      specificDays: [1, 2, 3, 4, 5, 6, 7],
      reminders: ["21:30"],
      notes: [],
      mood: {},
      difficulty: "easy",
      priority: "low",
      targetDays: 66,
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      archived: false,
      paused: false,
      badges: [],
      totalCompleted: 12,
      lastCompletedDate: "2026-01-12",
    },
    {
      id: 8,
      pic: sleep,
      name: "Sleep Early",
      description: "Sleep by 10 PM",
      checks: 1,
      streak: 2,
      bestStreak: 5,
      days: [5],
      color: "#EDE7F6",
      category: "Health",
      frequency: "daily",
      specificDays: [1, 2, 3, 4, 5, 6, 7],
      reminders: ["21:00"],
      notes: [],
      mood: {},
      difficulty: "hard",
      priority: "high",
      targetDays: 66,
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      archived: false,
      paused: false,
      badges: [],
      totalCompleted: 8,
      lastCompletedDate: "2026-01-13",
    },
  ]);

  const [selectedHabit, setSelectedHabit] = useState(null);
  const [viewMode, setViewMode] = useState("list");
  const [darkMode, setDarkMode] = useState(false);
  const [showNotifications, setShowNotifications] = useState(true);
  const [filter, setFilter] = useState({ category: "all", status: "all" });
  const [sortBy, setSortBy] = useState("streak");

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("waktok_habits");
    if (saved) {
      try {
        setHabits(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load habits:", e);
      }
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("waktok_habits", JSON.stringify(habits));
  }, [habits]);

  const availableIcons = [
    { src: muscle, name: "Exercise" },
    { src: obook, name: "Reading" },
    { src: pills, name: "Meditation" },
    { src: yoga, name: "Yoga" },
    { src: book, name: "Journal" },
    { src: water, name: "Water" },
    { src: tooth, name: "Dental" },
    { src: sleep, name: "Sleep" },
  ];

  const categories = [
    "Health",
    "Learning",
    "Productivity",
    "Self-care",
    "Fitness",
    "Mental Health",
    "Personal",
  ];

  const getFilteredHabits = useCallback(() => {
    let filtered = habits;

    if (filter.category !== "all") {
      filtered = filtered.filter((h) => h.category === filter.category);
    }

    if (filter.status === "active") {
      filtered = filtered.filter((h) => !h.archived && !h.paused);
    } else if (filter.status === "archived") {
      filtered = filtered.filter((h) => h.archived);
    } else if (filter.status === "paused") {
      filtered = filtered.filter((h) => h.paused);
    }

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "streak":
          return b.streak - a.streak;
        case "name":
          return a.name.localeCompare(b.name);
        case "lastCompleted":
          return new Date(b.lastCompletedDate || 0) - new Date(a.lastCompletedDate || 0);
        case "category":
          return a.category.localeCompare(b.category);
        default:
          return 0;
      }
    });

    return filtered;
  }, [habits, filter, sortBy]);

  const addHabit = (newHabit) => {
    const habitWithId = {
      ...newHabit,
      id: Date.now(),
      checks: 0,
      streak: 0,
      bestStreak: 0,
      days: [],
      notes: [],
      mood: {},
      badges: [],
      totalCompleted: 0,
      lastCompletedDate: null,
      createdAt: new Date().toISOString(),
      archived: false,
      paused: false,
      pausedAt: null,
    };
    setHabits((prev) => [...prev, habitWithId]);
  };

  const updateHabit = (habitId, updates) => {
    setHabits((prev) =>
      prev.map((habit) => (habit.id === habitId ? { ...habit, ...updates } : habit))
    );
  };

  const deleteHabit = (habitId) => {
    setHabits((prev) => prev.filter((habit) => habit.id !== habitId));
    if (selectedHabit?.id === habitId) {
      setSelectedHabit(null);
    }
  };

  const archiveHabit = (habitId) => {
    updateHabit(habitId, { archived: true });
  };

  const pauseHabit = (habitId) => {
    updateHabit(habitId, { paused: true, pausedAt: new Date().toISOString() });
  };

  const resumeHabit = (habitId) => {
    updateHabit(habitId, { paused: false, pausedAt: null });
  };

  const addNote = (habitId, date, text, mood, duration) => {
    setHabits((prev) =>
      prev.map((habit) => {
        if (habit.id === habitId) {
          return {
            ...habit,
            notes: [...habit.notes, { date, text, mood, duration }],
            mood: { ...habit.mood, [date]: mood },
          };
        }
        return habit;
      })
    );
  };

  const getHabitAnalytics = (habitId) => {
    const habit = habits.find((h) => h.id === habitId);
    if (!habit) return null;

    const completionRate = habit.checks > 0 ? Math.round((habit.checks / 7) * 100) : 0;
    const averagePerWeek = Math.round(habit.checks);
    const daysTracking = Math.floor(
      (new Date() - new Date(habit.createdAt)) / (1000 * 60 * 60 * 24)
    );
    const progressToTarget = Math.round((habit.streak / habit.targetDays) * 100);

    return {
      completionRate,
      averagePerWeek,
      daysTracking,
      progressToTarget,
      streakPercentage: Math.round((habit.streak / 30) * 100),
    };
  };

  const achievementCheck = (habitId) => {
    const habit = habits.find((h) => h.id === habitId);
    if (!habit) return [];

    const newBadges = [];

    if (habit.streak === 7 && !habit.badges.includes("7day_streak")) {
      newBadges.push("7day_streak");
    }
    if (habit.streak === 30 && !habit.badges.includes("30day_milestone")) {
      newBadges.push("30day_milestone");
    }
    if (habit.streak === 66 && !habit.badges.includes("habit_formed")) {
      newBadges.push("habit_formed");
    }
    if (habit.streak === 100 && !habit.badges.includes("century")) {
      newBadges.push("century");
    }
    if (habit.bestStreak >= 365 && !habit.badges.includes("yearly_master")) {
      newBadges.push("yearly_master");
    }

    if (newBadges.length > 0) {
      updateHabit(habitId, { badges: [...habit.badges, ...newBadges] });
    }

    return newBadges;
  };

  const exportData = () => {
    const dataStr = JSON.stringify(habits, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `waktok_export_${new Date().toISOString().split("T")[0]}.json`;
    link.click();
  };

  const importData = (jsonData) => {
    try {
      const imported = JSON.parse(jsonData);
      if (Array.isArray(imported)) {
        setHabits(imported);
        return true;
      }
      return false;
    } catch (error) {
      console.error("Import failed:", error);
      return false;
    }
  };

  const value = {
    habits,
    selectedHabit,
    setSelectedHabit,
    viewMode,
    setViewMode,
    darkMode,
    setDarkMode,
    showNotifications,
    setShowNotifications,
    filter,
    setFilter,
    sortBy,
    setSortBy,
    categories,
    availableIcons,
    getFilteredHabits,
    addHabit,
    updateHabit,
    deleteHabit,
    archiveHabit,
    pauseHabit,
    resumeHabit,
    addNote,
    getHabitAnalytics,
    achievementCheck,
    exportData,
    importData,
  };

  return <HabitContext.Provider value={value}>{children}</HabitContext.Provider>;
};
