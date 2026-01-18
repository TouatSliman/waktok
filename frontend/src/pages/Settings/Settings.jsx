import { useHabits } from "../../contexts/HabitContext";
import { Download, Upload, Moon, Bell } from "lucide-react";
import { useRef } from "react";

const Settings = () => {
  const { darkMode, setDarkMode, showNotifications, setShowNotifications, exportData, importData, habits } = useHabits();
  const fileInputRef = useRef(null);

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const success = importData(event.target.result);
        alert(success ? "Data imported successfully!" : "Failed to import data.");
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pl-20">
      <div className="p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Settings</h1>

        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Preferences</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Moon size={20} className="text-gray-600" />
                <span className="font-medium text-gray-700">Dark Mode</span>
              </div>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`w-12 h-6 rounded-full transition-colors ${darkMode ? "bg-blue-600" : "bg-gray-300"}`}
              />
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Bell size={20} className="text-gray-600" />
                <span className="font-medium text-gray-700">Notifications</span>
              </div>
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className={`w-12 h-6 rounded-full transition-colors ${showNotifications ? "bg-blue-600" : "bg-gray-300"}`}
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Data Management</h2>
          <div className="space-y-3">
            <button
              onClick={exportData}
              className="w-full flex items-center justify-between p-4 bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-200 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <Download size={20} className="text-blue-600" />
                <div className="text-left">
                  <p className="font-medium text-gray-800">Export Data</p>
                  <p className="text-sm text-gray-500">Download your habits as JSON</p>
                </div>
              </div>
              <span className="text-blue-600">→</span>
            </button>

            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full flex items-center justify-between p-4 bg-green-50 hover:bg-green-100 rounded-lg border border-green-200 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <Upload size={20} className="text-green-600" />
                <div className="text-left">
                  <p className="font-medium text-gray-800">Import Data</p>
                  <p className="text-sm text-gray-500">Restore your habits from backup</p>
                </div>
              </div>
              <span className="text-green-600">→</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleImport}
              className="hidden"
            />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 mt-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">About</h2>
          <div className="space-y-2 text-sm text-gray-600">
            <p>Waktok - Habit Tracker</p>
            <p>Version 1.0.0</p>
            <p>Built with React, Vite & Tailwind CSS</p>
            <p>© 2026 All rights reserved</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;