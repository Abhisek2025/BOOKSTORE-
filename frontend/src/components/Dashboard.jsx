import React, { useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import DashboardStats from "../components/DashboardStats";

import {
  FiHome,
  FiBookOpen,
  FiSearch,
  FiUser,
  FiSettings,
  FiInfo,
  FiBriefcase,
  FiGrid,
  FiMenu,
  FiX,
  FiEdit,
} from "react-icons/fi";
import { useAuth } from "../context/AuthProvider";
import Logout from "../components/Logout";
import NotificationBell from "../hooks/NotificationBell";

function DashboardPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { authUser } = useAuth();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const userName = authUser?.user?.fullName || "User";
  const userEmail = authUser?.user?.email || "user@email.com";

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
     ${
       isActive
         ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md"
         : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
     }`;

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200 overflow-hidden">
      {/* MOBILE HEADER */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white/90 backdrop-blur shadow z-50 flex items-center justify-between px-4">
        <button onClick={() => setSidebarOpen(true)}>
          <FiMenu size={22} />
        </button>
        <h2 className="font-bold text-slate-800">Dashboard</h2>
        <NotificationBell />
      </div>

      {/* SIDEBAR */}
      <motion.aside
        initial={{ x: -80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className={`
          fixed md:static z-40
          w-72 sm:w-80
          h-full
          bg-white/95 backdrop-blur-xl
          shadow-2xl
          p-6
          flex flex-col
          overflow-y-auto
          transform transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        {/* CLOSE */}
        <button
          onClick={() => setSidebarOpen(false)}
          className="md:hidden absolute top-4 right-4"
        >
          <FiX size={22} />
        </button>

        {/* LOGO */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white text-lg">
            <FiGrid />
          </div>
          <h2 className="text-xl font-extrabold text-slate-800">
            AbhiCloud
          </h2>
        </div>

        {/* USER CARD */}
        <div className="mb-8 p-5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg">
          <p className="font-semibold text-lg">{userName}</p>
          <p className="text-sm text-blue-100 truncate max-w-full">
            {userEmail}
          </p>

          <button
            onClick={() => navigate("/dashboard/profile")}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm transition"
          >
            <FiEdit /> Edit Profile
          </button>
        </div>

        {/* NAVIGATION */}
        <p className="text-xs font-semibold text-slate-400 uppercase mb-2">
          Main
        </p>
        <NavLink to="/" className={linkClass}>
          <FiHome /> Home
        </NavLink>
        <NavLink to="/course" className={linkClass}>
          <FiBookOpen /> Courses
        </NavLink>
        <NavLink to="/search" className={linkClass}>
          <FiSearch /> Search
        </NavLink>

        <p className="text-xs font-semibold text-slate-400 uppercase mt-6 mb-2">
          Dashboard
        </p>
        <NavLink to="/dashboard/profile" className={linkClass}>
          <FiUser /> Profile
        </NavLink>
        <NavLink to="/dashboard/books" className={linkClass}>
          <FiBookOpen /> My Books
        </NavLink>
        <NavLink to="/dashboard/settings" className={linkClass}>
          <FiSettings /> Settings
        </NavLink>

        <p className="text-xs font-semibold text-slate-400 uppercase mt-6 mb-2">
          Company
        </p>
        <NavLink to="/about" className={linkClass}>
          <FiInfo /> About
        </NavLink>
        <NavLink to="/career" className={linkClass}>
          <FiBriefcase /> Career
        </NavLink>

        <div className="pt-6 border-t border-slate-200 mt-6">
          <Logout />
        </div>
      </motion.aside>

      {/* CONTENT */}
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex-1 p-4 sm:p-6 md:p-10 mt-16 md:mt-0"
      >
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="
            bg-white/95 backdrop-blur-xl
            rounded-3xl shadow-xl
            p-4 sm:p-6
            min-h-[70vh] md:min-h-[80vh]
            text-slate-800
          "
        >
          <DashboardStats />
          <Outlet />
        </motion.div>
      </motion.main>
    </div>
  );
}

export default DashboardPage;
