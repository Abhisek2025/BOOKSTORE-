import React, { useState } from "react";
import { FiBell, FiLock, FiMonitor } from "react-icons/fi";
import { motion } from "framer-motion";

function Settings() {
  const [settings, setSettings] = useState({
    notifications: true,
    twoFactor: false,
    appearance: false,
  });

  const toggle = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-3xl mx-auto px-2 sm:px-4"
    >
      {/* HEADER */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-800">
          Settings
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Manage your account preferences and security
        </p>
      </div>

      {/* SETTINGS CARD */}
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 divide-y divide-slate-100">
        <SettingItem
          icon={<FiBell />}
          title="Email Notifications"
          description="Receive updates and announcements via email"
          checked={settings.notifications}
          onChange={() => toggle("notifications")}
        />

        <SettingItem
          icon={<FiLock />}
          title="Two-Factor Authentication"
          description="Add an extra layer of security to your account"
          checked={settings.twoFactor}
          onChange={() => toggle("twoFactor")}
        />

        <SettingItem
          icon={<FiMonitor />}
          title="Appearance Preferences"
          description="Use system default appearance settings"
          checked={settings.appearance}
          onChange={() => toggle("appearance")}
        />
      </div>
    </motion.div>
  );
}

function SettingItem({ icon, title, description, checked, onChange }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-6 hover:bg-slate-50 transition">
      {/* LEFT */}
      <div className="flex items-start gap-4">
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 text-blue-600 flex items-center justify-center text-lg shrink-0">
          {icon}
        </div>

        <div>
          <p className="font-semibold text-slate-800">
            {title}
          </p>
          <p className="text-sm text-slate-500">
            {description}
          </p>
        </div>
      </div>

      {/* TOGGLE */}
      <button
        onClick={onChange}
        className={`
          relative w-14 h-7 rounded-full transition-colors
          ${checked ? "bg-blue-600" : "bg-slate-300"}
        `}
      >
        <span
          className={`
            absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-white shadow
            transition-transform
            ${checked ? "translate-x-7" : ""}
          `}
        />
      </button>
    </div>
  );
}

export default Settings;
