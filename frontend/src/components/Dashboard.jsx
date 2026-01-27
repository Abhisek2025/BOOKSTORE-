import React, { useState, useEffect } from "react";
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

  /* ✅ FIXED: Safe scroll lock (mobile only) */
  useEffect(() => {
    if (sidebarOpen && window.innerWidth < 768) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [sidebarOpen]);

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
     ${
       isActive
         ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow"
         : "text-slate-600 hover:bg-slate-100 hover:translate-x-1"
     }`;

  return (
    <div className="relative flex h-[100dvh] bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200">

      {/* ===== MOBILE HEADER ===== */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-30 h-16 bg-white flex items-center justify-between px-4 shadow">
        <div className="flex items-center gap-3">
          <button onClick={() => setSidebarOpen(true)}>
            <FiMenu size={22} />
          </button>
          <h2 className="font-semibold text-lg">Dashboard</h2>
        </div>
        <NotificationBell />
      </div>

      {/* ===== MOBILE OVERLAY ===== */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ===== SIDEBAR ===== */}
      <aside
        className={`
          fixed top-0 left-0 z-50
          h-[100dvh] w-72
          bg-white shadow-xl
          p-6
          overflow-y-auto overscroll-contain
          transform transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:static
        `}
      >
        {/* Close (mobile) */}
        <button
          className="absolute top-4 right-4 md:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <FiX size={22} />
        </button>

        {/* Logo */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-center">
            <FiGrid />
          </div>
          <h2 className="text-xl font-bold">AbhiCloud</h2>
        </div>

        {/* User Card */}
        <div className="mb-8 p-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <p className="font-semibold">{userName}</p>
          <p className="text-sm truncate">{userEmail}</p>

          <button
            onClick={() => {
              navigate("/dashboard/profile");
              setSidebarOpen(false);
            }}
            className="mt-3 flex items-center gap-2 text-sm bg-white/20 px-3 py-2 rounded-lg"
          >
            <FiEdit /> Edit Profile
          </button>
        </div>

        {/* Navigation */}
        <p className="text-xs text-slate-400 font-semibold mb-2">MAIN</p>
        <NavLink to="/" className={linkClass} onClick={() => setSidebarOpen(false)}>
          <FiHome /> Home
        </NavLink>
        <NavLink to="/course" className={linkClass} onClick={() => setSidebarOpen(false)}>
          <FiBookOpen /> Courses
        </NavLink>
        <NavLink to="/search" className={linkClass} onClick={() => setSidebarOpen(false)}>
          <FiSearch /> Search
        </NavLink>

        <p className="text-xs text-slate-400 font-semibold mt-6 mb-2">DASHBOARD</p>
        <NavLink to="/dashboard/profile" className={linkClass} onClick={() => setSidebarOpen(false)}>
          <FiUser /> Profile
        </NavLink>
        <NavLink to="/dashboard/books" className={linkClass} onClick={() => setSidebarOpen(false)}>
          <FiBookOpen /> My Books
        </NavLink>
        <NavLink to="/dashboard/settings" className={linkClass} onClick={() => setSidebarOpen(false)}>
          <FiSettings /> Settings
        </NavLink>

        <p className="text-xs text-slate-400 font-semibold mt-6 mb-2">COMPANY</p>
        <NavLink to="/about" className={linkClass} onClick={() => setSidebarOpen(false)}>
          <FiInfo /> About
        </NavLink>
        <NavLink to="/career" className={linkClass} onClick={() => setSidebarOpen(false)}>
          <FiBriefcase /> Career
        </NavLink>

        <div className="mt-6 pt-4 border-t">
          <Logout />
        </div>
      </aside>

      {/* ===== CONTENT ===== */}
      <main className="flex-1 overflow-y-auto overscroll-contain p-3 sm:p-6 md:p-10 pt-20 md:pt-10">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-3xl shadow-md p-4 sm:p-6 min-h-[80vh]"
        >
          <DashboardStats />
          <Outlet />
        </motion.div>
      </main>
    </div>
  );
}

export default DashboardPage;
