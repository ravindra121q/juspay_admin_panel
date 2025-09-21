import { Icon } from "@iconify-icon/react";
import clsx from "clsx";
import React, { useContext } from "react";
import { AuthContext } from "../../../context/AuthContext";

const Notifications = ({ toggleNotifications }) => {
  const { theme } = useContext(AuthContext);

  const notifications = [
    {
      id: 1,
      icon: "mdi:bug-outline",
      text: "You have a bug that needs...",
      time: "Just now",
    },
    {
      id: 2,
      icon: "mdi:account-outline",
      text: "New user registered",
      time: "59 minutes ago",
    },
    {
      id: 3,
      icon: "mdi:bug-outline",
      text: "You have a bug that needs...",
      time: "12 hours ago",
    },
    {
      id: 4,
      icon: "mdi:rss",
      text: "Andi Lane subscribed to you",
      time: "Today, 11:59 AM",
    },
  ];

  const activities = [
    {
      id: 1,
      img: "https://i.pravatar.cc/40?img=1",
      text: "You have a bug that needs...",
      time: "Just now",
    },
    {
      id: 2,
      img: "https://i.pravatar.cc/40?img=2",
      text: "Released a new version",
      time: "59 minutes ago",
    },
    {
      id: 3,
      img: "https://i.pravatar.cc/40?img=3",
      text: "Submitted a bug",
      time: "12 hours ago",
    },
    {
      id: 4,
      img: "https://i.pravatar.cc/40?img=4",
      text: "Modified A data in Page X",
      time: "Today, 11:59 AM",
    },
    {
      id: 5,
      img: "https://i.pravatar.cc/40?img=5",
      text: "Deleted a page in Project X",
      time: "Feb 2, 2023",
    },
  ];

  const contacts = [
    { id: 1, img: "https://i.pravatar.cc/40?img=6", name: "Natali Craig" },
    { id: 2, img: "https://i.pravatar.cc/40?img=7", name: "Drew Cano" },
    { id: 3, img: "https://i.pravatar.cc/40?img=8", name: "Orlando Diggs" },
    { id: 4, img: "https://i.pravatar.cc/40?img=9", name: "Andi Lane" },
    { id: 5, img: "https://i.pravatar.cc/40?img=10", name: "Kate Morrison" },
    { id: 6, img: "https://i.pravatar.cc/40?img=11", name: "Koray Okumus" },
  ];

  return (
    <div
      className={clsx(
        "p-4 space-y-8 transition-colors duration-200 border-l",
        theme === "dark"
          ? "bg-[#1c1c1c] border-[#FFFFFF1A]"
          : "bg-white border-gray-200"
      )}
    >
      <div>
        <h2 className="text-base font-semibold mb-4">Notifications</h2>
        <div className="space-y-4">
          {notifications?.map((n) => (
            <div key={n.id} className="flex items-start gap-3">
              <div
                className={clsx(
                  "w-9 h-9 rounded-lg flex items-center justify-center bg-[#E3F5FF]"
                )}
              >
                <Icon
                  icon={n.icon}
                  className={clsx(
                    "text-lg",
                    theme === "dark" ? "text-black" : "text-gray-700"
                  )}
                />
              </div>
              <div>
                <p
                  className={clsx(
                    "text-sm",
                    theme === "dark" ? "text-gray-100" : "text-gray-900"
                  )}
                >
                  {n.text}
                </p>
                <p
                  className={clsx(
                    "text-xs",
                    theme === "dark" ? "text-gray-400" : "text-gray-500"
                  )}
                >
                  {n.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-base font-semibold mb-4">Activities</h2>
        <div className="space-y-6 relative">
          {activities.map((a, i) => (
            <div key={a.id} className="flex items-start gap-3 relative">
              <img
                src={a.img}
                alt={a.text}
                className="w-8 h-8 rounded-full object-cover"
              />
              <div>
                <p
                  className={clsx(
                    "text-sm",
                    theme === "dark" ? "text-gray-100" : "text-gray-900"
                  )}
                >
                  {a.text}
                </p>
                <p
                  className={clsx(
                    "text-xs",
                    theme === "dark" ? "text-gray-400" : "text-gray-500"
                  )}
                >
                  {a.time}
                </p>
              </div>
              {i !== activities.length - 1 && (
                <span className={clsx("absolute left-4 top-9 w-px h-8")} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-base font-semibold mb-4">Contacts</h2>
        <div className="space-y-4">
          {contacts.map((c) => (
            <div key={c.id} className="flex items-center gap-3">
              <img
                src={c.img}
                alt={c.name}
                className="w-8 h-8 rounded-full object-cover"
              />
              <p
                className={clsx(
                  "text-sm",
                  theme === "dark" ? "text-gray-100" : "text-gray-900"
                )}
              >
                {c.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Notifications;
