import { X } from "lucide-react";
import { useState } from "react";

const AddHabitModal = ({
  isOpen,
  onClose,
  onAddHabit,
  availableIcons,
  categories,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    selectedIcon: availableIcons[0]?.src || "",
    color: "#E3F2FD",
    category: categories[0] || "General",
    frequency: "daily",
    specificDays: [1, 2, 3, 4, 5, 6, 7],
    reminders: [],
    difficulty: "medium",
    priority: "medium",
    targetDays: 66,
  });

  const [reminderTime, setReminderTime] = useState("09:00");

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleIconSelect = (iconSrc) => {
    setFormData((prev) => ({
      ...prev,
      selectedIcon: iconSrc,
    }));
  };

  const handleColorSelect = (color) => {
    setFormData((prev) => ({
      ...prev,
      color: color,
    }));
  };

  const addReminder = () => {
    if (reminderTime && !formData.reminders.includes(reminderTime)) {
      setFormData((prev) => ({
        ...prev,
        reminders: [...prev.reminders, reminderTime],
      }));
    }
  };

  const removeReminder = (time) => {
    setFormData((prev) => ({
      ...prev,
      reminders: prev.reminders.filter((t) => t !== time),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name.trim() && formData.selectedIcon) {
      onAddHabit({
        pic: formData.selectedIcon,
        name: formData.name,
        description: formData.description,
        color: formData.color,
        category: formData.category,
        frequency: formData.frequency,
        specificDays: formData.specificDays,
        reminders: formData.reminders,
        difficulty: formData.difficulty,
        priority: formData.priority,
        targetDays: parseInt(formData.targetDays),
      });
      setFormData({
        name: "",
        description: "",
        selectedIcon: availableIcons[0]?.src || "",
        color: "#E3F2FD",
        category: categories[0] || "General",
        frequency: "daily",
        specificDays: [1, 2, 3, 4, 5, 6, 7],
        reminders: [],
        difficulty: "medium",
        priority: "medium",
        targetDays: 66,
      });
      setReminderTime("09:00");
      onClose();
    }
  };

  const colors = [
    "#E3F2FD",
    "#F3E5F5",
    "#FFF3E0",
    "#E8F5E9",
    "#FCE4EC",
    "#E1F5FE",
    "#F1F8E9",
    "#EDE7F6",
  ];

  return (
    <div className="fixed inset-0 bg-black/80 bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative">
        <button
          onClick={onClose}
                
          className="sticky top-4 right-4 float-right text-gray-400 hover:text-gray-600 z-10"
        >
          <X size={24} />
        </button>

        <div className="px-6 pt-6 pb-4">
          <h2 className="text-2xl font-bold text-gray-800">Add New Habit</h2>
          <p className="text-sm text-gray-500 mt-1">
            Create a habit to track your progress
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 pt-2 space-y-5">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Habit Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Morning Exercise"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Description (Optional)
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Add a short description..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows="2"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Select Icon *
            </label>
            <div className="grid grid-cols-4 gap-3">
              {availableIcons.map((icon, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleIconSelect(icon.src)}
                  className={`aspect-square rounded-lg border-2 transition-all hover:scale-105 flex items-center justify-center ${
                    formData.selectedIcon === icon.src
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 bg-white hover:border-gray-300"
                  }`}
                >
                  <img
                    src={icon.src}
                    alt={icon.name}
                    className="w-8 h-8 object-contain"
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Background Color
            </label>
            <div className="grid grid-cols-8 gap-2">
              {colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => handleColorSelect(color)}
                  className={`w-10 h-10 rounded-lg border-2 transition-all ${
                    formData.color === color
                      ? "border-gray-800 scale-110"
                      : "border-gray-200"
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="category"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Category
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="priority"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Priority
              </label>
              <select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="difficulty"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Difficulty
              </label>
              <select
                id="difficulty"
                name="difficulty"
                value={formData.difficulty}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="targetDays"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Target Days (Goal)
            </label>
            <input
              type="number"
              id="targetDays"
              name="targetDays"
              value={formData.targetDays}
              onChange={handleChange}
              min="1"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-xs text-gray-500 mt-1">
              Research shows 66 days to form a habit
            </p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Reminders (Optional)
            </label>
            <div className="flex space-x-2 mb-2">
              <input
                type="time"
                value={reminderTime}
                onChange={(e) => setReminderTime(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={addReminder}
                className="px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                Add
              </button>
            </div>
            {formData.reminders.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.reminders.map((time) => (
                  <div
                    key={time}
                    className="bg-blue-100 px-3 py-1 rounded-full flex items-center space-x-2"
                  >
                    <span className="text-sm text-blue-800">{time}</span>
                    <button
                      type="button"
                      onClick={() => removeReminder(time)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600"
            >
              Create Habit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddHabitModal;
