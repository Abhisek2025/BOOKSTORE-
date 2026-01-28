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

  /* ================= SCROLL: hide down / show up (PERFORMANCE SAFE) ================= */
  useEffect(() => {
    const onScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          const currentY = window.scrollY;

          setScrolled(currentY > 20);

          if (currentY > lastScrollY.current && currentY > 80) {
            setHidden(true);
          } else {
            setHidden(false);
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

  /* ================= SEARCH ================= */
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
      {/* ================= NAVBAR ================= */}
      <motion.header
        initial={{ y: 0 }}
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className={`fixed top-0 left-0 w-full z-50
          ${scrolled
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
              <ul className="flex gap-2 font-medium">
                {React.Children.map(navItem.props.children, (item) => (
                  <li className="relative group px-3 py-2 rounded-full transition-all duration-300 hover:bg-pink-50 dark:hover:bg-base-200">
                    <span className="relative z-10">{item}</span>
                    <span
                      className="
                        absolute left-1/2 bottom-1
                        h-[2px] w-0
                        bg-gradient-to-r from-pink-500 to-rose-500
                        transition-all duration-300
                        group-hover:w-2/3
                        group-hover:left-1/6
                      "
                    />
                  </li>
                ))}
              </ul>
            </nav>

            {/* RIGHT */}
            <div className="flex items-center gap-3">

              {/* SEARCH (DESKTOP) */}
              <div className="relative hidden md:block group">
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-pink-500 transition" />
                <input
                  type="text"
                  placeholder="Search books..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="
                    w-56 lg:w-64
                    rounded-full
                    bg-base-100 dark:bg-base-200
                    pl-11 pr-4 py-2.5
                    border border-base-200 dark:border-base-300
                    outline-none
                    transition-all duration-300
                    focus:border-pink-400
                    focus:ring-2 focus:ring-pink-400/40
                    hover:shadow-md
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

      {/* ================= MOBILE DRAWER ================= */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40"
          onClick={() => setMobileOpen(false)}
        >
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="
              w-80 max-w-[85%] h-full
              bg-white/90 dark:bg-base-200/90
              backdrop-blur-xl
              p-6
              shadow-2xl
              rounded-r-3xl
              flex flex-col
            "
          >
            {/* HEADER */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold tracking-wide">Menu</h2>
              <FaTimes
                className="text-xl cursor-pointer transition-transform duration-300 hover:rotate-90 hover:text-pink-500"
                onClick={() => setMobileOpen(false)}
              />
            </div>

            {/* SEARCH (MOBILE) */}
           {mobileOpen && (
  <div
    className="
      fixed inset-0 z-50
      bg-gradient-to-r from-black/60 to-black/30
      backdrop-blur-sm
    "
    onClick={() => setMobileOpen(false)}
  >
    <motion.div
      initial={{ x: "-100%" }}
      animate={{ x: 0 }}
      transition={{
        duration: 0.22,          // 🔥 faster
        ease: [0.25, 0.8, 0.25, 1], // 🔥 smoother easing
      }}
      onClick={(e) => e.stopPropagation()}
      className="
        w-80 max-w-[85%] h-full
        bg-white/95 dark:bg-base-200/95
        backdrop-blur-2xl
        p-6
        shadow-[0_20px_50px_rgba(0,0,0,0.25)]
        rounded-r-[2.5rem]
        flex flex-col
        border-r border-white/20 dark:border-base-300
      "
    >
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold tracking-wide">Menu</h2>
        <FaTimes
          className="
            text-xl cursor-pointer
            transition-all duration-200
            hover:rotate-90 hover:text-pink-500
            active:scale-90
          "
          onClick={() => setMobileOpen(false)}
        />
      </div>

      {/* SEARCH (MOBILE) */}
      <div className="relative mb-5 group">
        <FaSearch className="
          absolute left-4 top-1/2 -translate-y-1/2
          text-gray-400
          group-focus-within:text-pink-500
          transition
        " />
        <input
          type="text"
          placeholder="Search books..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
            w-full
            rounded-2xl
            bg-base-100/80 dark:bg-base-300/60
            pl-11 pr-4 py-3
            border border-base-200/60 dark:border-base-300
            outline-none
            transition-all duration-200
            focus:border-pink-400
            focus:ring-2 focus:ring-pink-400/40
          "
        />
      </div>

      {/* MENU */}
      <ul className="menu gap-1 font-medium">
        {React.Children.map(navItem.props.children, (item) => (
          <li
            className="
              rounded-xl
              transition-all duration-200
              hover:bg-pink-50 dark:hover:bg-base-300
              hover:pl-4
              active:scale-[0.98]
            "
          >
            {item}
          </li>
        ))}
      </ul>
    </motion.div>
  </div>
)}


      {/* SPACER */}
      <div className="h-16" />
    </>
  );
}

export default Navbar;
