import React, { useState } from "react";
import { FiBell, FiLock, FiMonitor } from "react-icons/fi";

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
    <div className="max-w-3xl">
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Settings</h1>
        <p className="text-slate-500 text-sm mt-1">
          Manage your account preferences and security
        </p>
      </div>

      {/* SETTINGS CARD */}
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 space-y-6">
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
    </div>
  );
}

function SettingItem({ icon, title, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-start gap-4">
        {/* ICON */}
        <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-lg">
          {icon}
        </div>

        {/* TEXT */}
        <div>
          <p className="font-semibold text-slate-800">{title}</p>
          <p className="text-sm text-slate-500">{description}</p>
        </div>
      </div>

      {/* TOGGLE */}
      <button
        onClick={onChange}
        className={`relative w-12 h-6 rounded-full transition
          ${checked ? "bg-blue-600" : "bg-slate-300"}
        `}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform
            ${checked ? "translate-x-6" : ""}
          `}
        />
      </button>
    </div>
  );
}

export default Settings;
