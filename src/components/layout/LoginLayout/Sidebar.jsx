import { Icon } from "@iconify-icon/react/dist/iconify.mjs";
import clsx from "clsx";
import React, { useCallback, useContext, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext";
import images from "../../../lib/exportImages";

const Row = React.memo(({ icon, label, path, active, compact, onClick }) => {
  const navigate = useNavigate();
  const handle = (e) => {
    e?.preventDefault();
    if (onClick) return onClick();
    if (path) navigate(path);
  };

  return (
    <div
      role={path ? "button" : "listitem"}
      tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " " ? handle() : null)}
      onClick={handle}
      className={clsx(
        "flex items-center gap-3 select-none rounded px-2",
        compact ? "py-1.5" : "py-3",
        active ? "text-black font-semibold" : "hover:text-black hover:font-bold"
      )}
      aria-current={active ? "page" : undefined}
    >
      <span className="text-lg opacity-95">{icon}</span>
      <span className="text-sm">{label}</span>
    </div>
  );
});

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [userProfileOpen, setUserProfileOpen] = useState(true);
  const { theme } = useContext(AuthContext);

  const isActive = useCallback(
    (path) =>
      path &&
      (location.pathname === path || location.pathname.startsWith(path + "/")),
    [location.pathname]
  );

  const dashboards = useMemo(
    () => [
      {
        key: "default",
        label: "Default",
        path: "/default",
        icon: <Icon icon="mdi:chart-pie" />,
      },
      {
        key: "order-list",
        label: "Order List",
        path: "/order-list",
        icon: <Icon icon="mdi:inbox-outline" />,
      },
      {
        key: "projects",
        label: "Projects",
        // path: "/dashboard/projects",
        icon: <Icon icon="mdi:folder-outline" />,
      },
      {
        key: "courses",
        label: "Online Courses",
        // path: "/dashboard/courses",
        icon: <Icon icon="mdi:book-open-variant" />,
      },
    ],
    []
  );

  const baseText = theme === "dark" ? "text-gray-200" : "text-gray-800";
  const mutedText = "text-gray-400";
  const sectionLabel = "text-gray-400";
  const borderColor = theme === "dark" ? "border-gray-700" : "border-gray-100";

  return (
    <aside
      className={clsx(
        "w-[260px] h-screen p-5 text-sm overflow-auto transition-colors duration-200",
        theme === "dark"
          ? "border-r border-[#FFFFFF1A]"
          : "border-r border-gray-200"
      )}
    >
      <div className="flex items-center gap-4 mb-6">
        <img
          src={images.sidebar.userAvatar}
          alt="avatar"
          className="w-8 h-8 rounded-full object-cover"
        />
        <div>
          <div className={clsx("text-sm font-semibold", baseText)}>ByeWind</div>
          <div
            // onClick={() => navigate("/account")}
            className={clsx(
              "text-xs cursor-pointer inline-flex items-center gap-1 hover:text-black hover:font-bold",
              mutedText
            )}
          >
            <span>Account</span>
            <Icon
              icon="iconamoon:arrow-right-2-light"
              className="text-[13px]"
            />
          </div>
        </div>
      </div>
      <div className="mb-6">
        <div
          className={clsx(
            "flex justify-between items-center text-sm mb-3",
            sectionLabel
          )}
        >
          <span>Favorites</span>
          <span>Recently</span>
        </div>
        <ul className="pl-4 space-y-2">
          <li className="list-disc list-inside">
            <button
              onClick={() => navigate("/overview")}
              className={clsx(
                "text-sm",
                isActive("/overview") ? "text-black font-semibold" : baseText
              )}
            >
              Overview
            </button>
          </li>
          <li className="list-disc list-inside">
            <button
              onClick={() => navigate("/projects")}
              className={clsx(
                "text-sm",
                isActive("/projects") ? "text-black font-semibold" : baseText
              )}
            >
              Projects
            </button>
          </li>
        </ul>
      </div>
      <div className="mb-6">
        <div className={clsx("text-sm mb-3", sectionLabel)}>Dashboards</div>
        <div className="flex flex-col gap-2">
          {dashboards?.map((d) => {
            const active = isActive(d.path);
            return d.key === "default" || d.key === "order-list" ? (
              <div
                key={d.key}
                onClick={() => navigate(d.path)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && navigate(d.path)}
                className={clsx(
                  "relative flex items-center gap-3 rounded-xl px-3 py-1 hover:font-bold",
                  active &&
                    (theme === "dark"
                      ? "bg-[#FFFFFF1A] text-white"
                      : "bg-[#f5f5f5]")
                )}
              >
                {!active && (
                  <span className="text-sm text-gray-300">
                    <Icon icon="mdi:chevron-right" />
                  </span>
                )}
                <div
                  className={clsx(
                    "-ml-1 rounded-full",
                    active ? "w-1.5 h-6 bg-black" : "w-1.5 h-6 invisible"
                  )}
                />{" "}
                <div className="flex items-center gap-3 ml-1">
                  <div className="text-lg">{d.icon}</div>
                  <div
                    className={clsx(
                      active
                        ? "font-semibold"
                        : theme === "dark"
                        ? "text-white"
                        : baseText
                    )}
                  >
                    {d.label}
                  </div>
                </div>
              </div>
            ) : (
              <div
                key={d.key}
                onClick={() => navigate(d.path)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && navigate(d.path)}
                className={clsx(
                  "flex items-center gap-3 cursor-pointer px-2 py-2 rounded hover:text-pink-500",
                  active
                    ? "text-black font-semibold"
                    : theme === "dark"
                    ? "text-white"
                    : baseText
                )}
              >
                <span className="text-sm text-gray-300">
                  <Icon icon="mdi:chevron-right" />
                </span>
                <div className="text-lg">{d.icon}</div>
                <div className="text-sm">{d.label}</div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="mb-6">
        <div className={clsx("text-sm mb-3", sectionLabel)}>Pages</div>
        <div className="flex flex-col gap-1">
          <div>
            <div className="flex items-center">
              <button
                onClick={() => setUserProfileOpen((s) => !s)}
                aria-expanded={userProfileOpen}
                className={clsx(
                  "flex items-center gap-3 w-full text-left px-2 py-2 rounded hover:text-black",
                  theme === "dark" ? "text-white" : baseText
                )}
              >
                <Icon icon="mdi:account-box-outline" className="text-lg" />
                <span className="text-sm flex-1">User Profile</span>
                <Icon
                  icon={
                    userProfileOpen ? "mdi:chevron-down" : "mdi:chevron-right"
                  }
                />
              </button>
            </div>
            {userProfileOpen && (
              <div className="pl-8 mt-1 flex flex-col gap-2">
                <Row
                  compact
                  label="Overview"
                  // path="/user/overview"
                  active={isActive("/user/overview")}
                />
                <Row
                  compact
                  label="Projects"
                  // path="/user/projects"
                  active={isActive("/user/projects")}
                />
                <Row
                  compact
                  label="Campaigns"
                  // path="/user/campaigns"
                  active={isActive("/user/campaigns")}
                />
                <Row
                  compact
                  label="Documents"
                  // path="/user/documents"
                  active={isActive("/user/documents")}
                />
                <Row
                  compact
                  label="Followers"
                  // path="/user/followers"
                  active={isActive("/user/followers")}
                />
              </div>
            )}
          </div>

          <div className="mt-2 space-y-1">
            {[
              {
                icon: "mdi:card-account-details-outline",
                label: "Account",
                // path: "/account",
              },
              {
                icon: "mdi:account-group-outline",
                label: "Corporate",
                // path: "/corporate",
              },
              {
                icon: "mdi:newspaper-variant-outline",
                label: "Blog",
                // path: "/blog",
              },
              {
                icon: "mdi:chat-outline", label: "Social",
                // path: "/social"
              },
            ].map((item) => (
              <div key={item.path} className="flex items-center">
                <span className="text-sm text-gray-300 mr-2">
                  <Icon icon="mdi:chevron-right" />
                </span>
                <Row
                  icon={<Icon icon={item.icon} />}
                  label={item.label}
                  path={item.path}
                  active={isActive(item.path)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
