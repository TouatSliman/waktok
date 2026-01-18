import { NavLink } from "react-router-dom";
import { Home, Calendar, BarChart3, Settings } from "lucide-react";

const Sidebar = () => {
  const navItems = [
    { to: "/", icon: Home, label: "Dashboard" },
    { to: "/calendar", icon: Calendar, label: "Calendar" },
    { to: "/statistics", icon: BarChart3, label: "Statistics" },
    { to: "/settings", icon: Settings, label: "Settings" },
  ];

  return (
    <aside className="fixed top-0 left-0 h-full bg-white border-r border-gray-200 shadow-lg w-20 z-40">
      <div className="py-4 border-b border-gray-200 flex items-center justify-center">
          <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-lg">W</span>
          </div>
      </div>

      <nav className="p-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? "bg-blue-500 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`
                }
              >
                <item.icon size={20} strokeWidth={2} />
                {/* <span className="font-medium">{item.label}</span> */}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="absolute bottom-0 left-0 w-full p-6 border-t border-gray-200 flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-blue-600 font-semibold text-sm">U</span>
          </div>
          {/* <div className="flex-1">
            <p className="text-sm font-medium text-gray-700">User</p>
            <p className="text-xs text-gray-500">waktok@user.com</p>
          </div> */}
      </div>
    </aside>
  );
};

export default Sidebar;
