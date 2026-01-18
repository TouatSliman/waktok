import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HabitProvider } from "./contexts/HabitContext";
import Sidebar from "./components/Sidebar/Sidebar";
import Dashboard from "./pages/Dashboard/Dashboard";
import Statistics from "./pages/Statistics/Statistics";
import Settings from "./pages/Settings/Settings";
import Calendar from "./pages/Calendar/Calendar";

function App() {
  return (
    <HabitProvider>
      <Router>
        <div className="flex">
          <Sidebar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/calendar" element={<Calendar />} />
              <Route path="/statistics" element={<Statistics />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </div>
        </div>
      </Router>
    </HabitProvider>
  );
}

export default App;
