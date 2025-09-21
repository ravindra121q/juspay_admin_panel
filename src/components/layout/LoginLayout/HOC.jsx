import clsx from "clsx";
import React, { useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext";
import HeaderNav from "../NavBar/HeaderNav";
import Notifications from "./Notiications";
import Sidebar from "./Sidebar";

const HOC = (WrappedComponent) => {
  const Layout = (props) => {
    const [isSidebarVisible, setSidebarVisible] = useState(false);
    const navigate = useNavigate();
    const { theme } = useContext(AuthContext);
    const [isNotificationsVisible, setNotificationsVisible] = useState(false);

    const toggleSidebar = () => setSidebarVisible((prev) => !prev);
    const toggleNotifications = () => setNotificationsVisible((prev) => !prev);
    const location = useLocation();
    const pathName = location.pathname || "/";

    return (
      <div
        className={clsx(
          "flex h-screen w-full overflow-hidden transition-colors duration-200",
          theme === "dark"
            ? "bg-gray-900 text-gray-100"
            : "bg-[#f6f8fa] text-gray-800"
        )}
      >
        <div
          className={clsx(
            "fixed md:relative top-0 left-0 h-full w-64 z-30 transform transition-transform duration-300 ease-in-out",
            theme === "dark" ? "bg-[#1c1c1c]" : "bg-white",
            isSidebarVisible ? "translate-x-0" : "-translate-x-full",
            "md:translate-x-0 md:z-auto"
          )}
        >
          <Sidebar
            toggleSidebar={toggleSidebar}
            isSidebarVisible={isSidebarVisible}
          />
        </div>

        {isSidebarVisible && (
          <div
            className="fixed inset-0 bg-black bg-opacity-30 z-20 md:hidden"
            onClick={toggleSidebar}
          />
        )}

        <div className="flex flex-col flex-1 ff_manrope">
          <div
            className={clsx(
              "w-full z-10 transition-colors duration-200",
              theme === "dark"
                ? "bg-[#1c1c1c] border-b border-[#FFFFFF1A]"
                : "bg-white"
            )}
          >
            <HeaderNav toggleSidebar={toggleSidebar} />
          </div>

          <main
            className={clsx(
              "flex-1 overflow-auto p-4",
              theme === "dark" ? "bg-[#1c1c1c]" : "bg-white"
            )}
          >
            <WrappedComponent
              {...props}
              toggleSidebar={toggleSidebar}
              elements={props.elements}
            />
          </main>
        </div>

        {pathName === "/default" && (
          <div
            className={clsx(
              theme === "dark"
                ? "bg-[#FFFFFF1A] text-gray-100"
                : "bg-white text-gray-800"
            )}
          >
            <Notifications toggleNotifications={toggleNotifications} />
          </div>
        )}
      </div>
    );
  };

  return Layout;
};

export default HOC;
