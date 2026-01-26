import { FiBell, FiCheck } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const initialNotifications = [
  { id: 1, text: "Welcome to AbhiCloud 🎉", unread: true },
  { id: 2, text: "Profile updated successfully ✅", unread: true },
  { id: 3, text: "New course added 📚", unread: false },
];

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState(initialNotifications);
  const ref = useRef(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const markAllRead = () => {
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, unread: false }))
    );
  };

  const markRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, unread: false } : n
      )
    );
  };

  return (
    <div className="relative" ref={ref}>
      {/* BELL BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="relative p-2 rounded-xl hover:bg-slate-100 transition"
      >
        <FiBell size={20} className="text-slate-700" />

        {/* UNREAD BADGE */}
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {/* DROPDOWN */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="
              absolute right-0 mt-3 w-80
              bg-white/95 backdrop-blur-xl
              shadow-2xl rounded-2xl
              border border-slate-200
              z-50
            "
          >
            {/* HEADER */}
            <div className="flex items-center justify-between px-4 py-3 border-b">
              <h4 className="font-semibold text-slate-800">
                Notifications
              </h4>

              {unreadCount > 0 && (
                <button
                  onClick={markAllRead}
                  className="text-xs text-blue-600 hover:underline flex items-center gap-1"
                >
                  <FiCheck />
                  Mark all read
                </button>
              )}
            </div>

            {/* LIST */}
            <ul className="max-h-72 overflow-auto p-2">
              {notifications.length === 0 && (
                <p className="text-center text-sm text-slate-500 py-6">
                  No notifications 🎉
                </p>
              )}

              {notifications.map((n) => (
                <li
                  key={n.id}
                  onClick={() => markRead(n.id)}
                  className={`
                    px-3 py-3 rounded-xl mb-1 cursor-pointer transition
                    ${
                      n.unread
                        ? "bg-blue-50 hover:bg-blue-100"
                        : "hover:bg-slate-100"
                    }
                  `}
                >
                  <p className="text-sm text-slate-700">
                    {n.text}
                  </p>

                  {n.unread && (
                    <span className="text-xs text-blue-600">
                      New
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
