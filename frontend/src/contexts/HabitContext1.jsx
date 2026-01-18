import { createContext, useContext, useState } from "react";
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
      checks: 0,
      streak: 0,
      days: [],
      color: "#E3F2FD",
    },
    {
      id: 2,
      pic: muscle,
      name: "Exercise",
      checks: 4,
      streak: 10,
      days: [1, 2, 3, 4, 5],
      color: "#F3E5F5",
    },
    {
      id: 3,
      pic: pills,
      name: "Meditate",
      checks: 6,
      streak: 8,
      days: [1, 3, 5, 7],
      color: "#FFF3E0",
    },
    {
      id: 4,
      pic: yoga,
      name: "Yoga",
      checks: 2,
      streak: 3,
      days: [2, 4],
      color: "#E8F5E9",
    },
    {
      id: 5,
      pic: book,
      name: "Journal",
      checks: 5,
      streak: 7,
      days: [1, 2, 3, 4, 5, 6],
      color: "#FCE4EC",
    },
    {
      id: 6,
      pic: water,
      name: "Drink Water",
      checks: 7,
      streak: 15,
      days: [1, 2, 3, 4, 5, 6, 7],
      color: "#E1F5FE",
    },
    {
      id: 7,
      pic: tooth,
      name: "Floss",
      checks: 3,
      streak: 0,
      days: [2, 4, 6],
      color: "#F1F8E9",
    },
    {
      id: 8,
      pic: sleep,
      name: "Sleep Early",
      checks: 1,
      streak: 2,
      days: [5],
      color: "#EDE7F6",
    },
  ]);

  const [selectedHabit, setSelectedHabit] = useState(null);
  const [viewMode, setViewMode] = useState("list"); // "list" or "grid"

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

  const addHabit = (newHabit) => {
    const habitWithId = {
      ...newHabit,
      id: Date.now(),
      color: "#E3F2FD",
    };
    setHabits((prev) => [...prev, habitWithId]);
  };

  const updateHabit = (habitId, updates) => {
    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === habitId ? { ...habit, ...updates } : habit
      )
    );
  };

  const deleteHabit = (habitId) => {
    setHabits((prev) => prev.filter((habit) => habit.id !== habitId));
    if (selectedHabit?.id === habitId) {
      setSelectedHabit(null);
    }
  };

  const value = {
    habits,
    availableIcons,
    selectedHabit,
    setSelectedHabit,
    viewMode,
    setViewMode,
    addHabit,
    updateHabit,
    deleteHabit,
  };

  return (
    <HabitContext.Provider value={value}>{children}</HabitContext.Provider>
  );
};
