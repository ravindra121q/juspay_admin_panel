import { Icon } from "@iconify-icon/react";
import clsx from "clsx";
import { useContext, useState } from "react";
import { useLocation } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext";

const HeaderNav = ({ toggleSidebar, toggleNotifications }) => {
  const [search, setSearch] = useState("");
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useContext(AuthContext);

  const pathSplit = pathname.split("/").filter(Boolean);
  const parent =
    pathSplit.length > 1 ? pathSplit[pathSplit.length - 2] : "Dashboards";
  const current = pathSplit[pathSplit.length - 1] || "Default";

  return (
    <header
      className={clsx(
        "w-full flex items-center justify-between px-6 py-2 border border-[#FFFFFF1A]"
      )}
    >
      <div
        className={`flex items-center gap-3 ${
          theme === "dark" ? "text-gray-300" : "text-gray-600"
        }`}
      >
        <button
          onClick={toggleSidebar}
          aria-label="Toggle sidebar"
          className={`p-1 rounded-md ${
            theme === "dark" ? "hover:bg-gray-800" : "hover:bg-gray-100"
          }`}
        >
          <Icon icon="mdi:view-list-outline" className="text-xl" />
        </button>
        <Icon icon="mdi:star-outline" className="text-xl" />
        <span
          className={`text-sm capitalize ${
            theme === "dark" ? "text-gray-400" : "text-gray-400"
          }`}
        >
          {parent}
        </span>
        <span
          className={`${theme === "dark" ? "text-gray-500" : "text-gray-500"}`}
        >
          /
        </span>
        <span className="text-sm font-medium capitalize">{current}</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <Icon
            icon="mdi:magnify"
            className={`absolute left-3 top-1/2 -translate-y-1/2 text-base ${
              theme === "dark" ? "text-gray-400" : "text-gray-400"
            }`}
          />
          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`w-56 pl-9 pr-10 py-1.5 rounded-xl focus:outline-none text-sm
            ${
              theme === "dark"
                ? "bg-gray-800 placeholder-gray-400 text-gray-100"
                : "bg-gray-100 placeholder-gray-400 text-gray-800"
            }`}
          />
          <span
            className={`absolute right-2 top-1/2 -translate-y-1/2 text-xs ${
              theme === "dark" ? "text-gray-400" : "text-gray-400"
            }`}
          >
            ⌘ /
          </span>
        </div>

        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className={`p-2 rounded-md ${
            theme === "dark" ? "hover:bg-gray-800" : "hover:bg-gray-100"
          }`}
        >
          <Icon
            icon={theme === "dark" ? "mdi:weather-sunny" : "mdi:weather-night"}
            className="text-xl"
          />
        </button>

        <button
          onClick={toggleNotifications}
          aria-label="History"
          className={`p-2 rounded-md ${
            theme === "dark" ? "hover:bg-gray-800" : "hover:bg-gray-100"
          }`}
        >
          <Icon icon="mdi:history" className="text-xl" />
        </button>

        <button
          onClick={toggleNotifications}
          aria-label="Notifications"
          className={`p-2 rounded-md ${
            theme === "dark" ? "hover:bg-gray-800" : "hover:bg-gray-100"
          }`}
        >
          <Icon icon="mdi:bell-outline" className="text-xl" />
        </button>

        <button
          onClick={toggleNotifications}
          aria-label="Menu"
          className={`p-2 rounded-md ${
            theme === "dark" ? "hover:bg-gray-800" : "hover:bg-gray-100"
          }`}
        >
          <Icon icon="mdi:view-list-outline" className="text-xl" />
        </button>
      </div>
    </header>
  );
};

export default HeaderNav;
