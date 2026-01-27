import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Login from "./Login";
import Logout from "../components/Logout";
import { useAuth } from "../context/AuthProvider";
import {
  FaBars,
  FaSearch,
  FaSun,
  FaMoon,
  FaUser,
  FaBook,
  FaCog,
  FaTimes,
} from "react-icons/fa";

function Navbar() {
  const { authUser } = useAuth();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  const userName = authUser?.user?.fullName || authUser?.fullName || "";

  /* ===========================
     SCROLL: hide down / show up
     =========================== */
  useEffect(() => {
    const onScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          const currentY = window.scrollY;

          setScrolled(currentY > 20);

          if (currentY > lastScrollY.current && currentY > 80) {
            setHidden(true);   // scrolling down
          } else {
            setHidden(false);  // scrolling up
          }

          lastScrollY.current = currentY;
          ticking.current = false;
        });

        ticking.current = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ===========================
     SEARCH (debounced)
     =========================== */
  useEffect(() => {
    if (search.trim().length < 2) return;
    const timeout = setTimeout(() => {
      navigate(`/search?q=${search.trim()}`);
      setMobileOpen(false);
    }, 400);
    return () => clearTimeout(timeout);
  }, [search, navigate]);

  const navItem = (
    <>
      <li><Link to="/">Home</Link></li>
      <li><Link to="/course">Course</Link></li>
      <li><Link to="/contact">Contact</Link></li>
      <li><Link to="/about">About</Link></li>
      <li><Link to="/career">Career</Link></li>
    </>
  );

  return (
    <>
      {/* ===== NAVBAR ===== */}
      <motion.header
        initial={{ y: 0 }}
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className={`fixed top-0 left-0 w-full z-50
          transition-all duration-300
          ${
            scrolled
              ? "bg-white/80 dark:bg-base-300/80 backdrop-blur-md shadow-lg"
              : "bg-white dark:bg-base-300"
          }`}
      >
        <div className="max-w-screen-2xl mx-auto px-4 md:px-10">
          <div className="flex items-center justify-between h-16">

            {/* LEFT */}
            <div className="flex items-center gap-3">
              <button
                className="lg:hidden text-xl"
                onClick={() => setMobileOpen(true)}
              >
                <FaBars />
              </button>

              <Link
                to="/"
                className="text-2xl font-extrabold tracking-tight
                bg-gradient-to-r from-pink-500 to-rose-500
                bg-clip-text text-transparent"
              >
                BookStore
              </Link>
            </div>

            {/* CENTER (DESKTOP) */}
            <nav className="hidden lg:flex">
              <ul className="flex gap-6 font-medium">{navItem}</ul>
            </nav>

            {/* RIGHT */}
            <div className="flex items-center gap-3">

              {/* SEARCH (DESKTOP) */}
              <div className="relative hidden md:block">
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search books..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="
                    input input-bordered
                    rounded-full w-56 lg:w-64
                    pl-10 focus:ring-2 focus:ring-pink-400
                  "
                />
              </div>

              {/* THEME */}
              <label className="swap swap-rotate">
                <input type="checkbox" className="theme-controller" value="dark" />
                <FaSun className="swap-off text-xl text-yellow-500" />
                <FaMoon className="swap-on text-xl text-indigo-400" />
              </label>

              {/* AUTH */}
              {authUser ? (
                <div className="dropdown dropdown-end">
                  <label
                    tabIndex={0}
                    className="
                      btn btn-circle
                      bg-gradient-to-r from-pink-500 to-rose-500
                      text-white font-bold
                    "
                  >
                    {userName.charAt(0).toUpperCase()}
                  </label>

                  <ul
                    tabIndex={0}
                    className="
                      mt-3 w-64 p-4
                      menu dropdown-content
                      bg-base-100 dark:bg-base-200
                      rounded-2xl shadow-2xl
                    "
                  >
                    <li className="px-4 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 text-white">
                      Hi, {userName}
                    </li>

                    <div className="divider my-2" />

                    <li><Link to="/dashboard"><FaUser /> Dashboard</Link></li>
                    <li><Link to="/dashboard/books"><FaBook /> My Books</Link></li>
                    <li><Link to="/dashboard/settings"><FaCog /> Settings</Link></li>

                    <div className="divider my-2" />
                    <li><Logout /></li>
                  </ul>
                </div>
              ) : (
                <Login />
              )}
            </div>
          </div>
        </div>
      </motion.header>

      {/* ===== MOBILE DRAWER ===== */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40"
          onClick={() => setMobileOpen(false)}
        >
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="w-72 h-full bg-base-100 p-6 shadow-xl"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Menu</h2>
              <FaTimes
                className="text-xl cursor-pointer"
                onClick={() => setMobileOpen(false)}
              />
            </div>

            {/* MOBILE SEARCH */}
            <div className="relative mb-4">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search books..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input input-bordered w-full pl-10 rounded-full"
              />
            </div>

            <ul className="menu gap-2">{navItem}</ul>
          </motion.div>
        </div>
      )}

      {/* Spacer */}
      <div className="h-16" />
    </>
  );
}

export default Navbar;
