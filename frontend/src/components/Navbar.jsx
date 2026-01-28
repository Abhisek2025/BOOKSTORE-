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

  /* ================= SCROLL ================= */
  useEffect(() => {
    const onScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          const currentY = window.scrollY;

          setScrolled(currentY > 20);
          setHidden(currentY > lastScrollY.current && currentY > 80);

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
              <button className="lg:hidden text-xl" onClick={() => setMobileOpen(true)}>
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

            {/* CENTER */}
            <nav className="hidden lg:flex">
              <ul className="flex gap-2 font-medium">
                {React.Children.map(navItem.props.children, (item) => (
                  <li className="px-3 py-2 rounded-full hover:bg-pink-50 dark:hover:bg-base-200">
                    {item}
                  </li>
                ))}
              </ul>
            </nav>

            {/* RIGHT */}
            <div className="flex items-center gap-3">
              <div className="relative hidden md:block">
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search books..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-56 rounded-full pl-11 pr-4 py-2.5 border"
                />
              </div>

              <label className="swap swap-rotate">
                <input type="checkbox" className="theme-controller" value="dark" />
                <FaSun className="swap-off text-xl text-yellow-500" />
                <FaMoon className="swap-on text-xl text-indigo-400" />
              </label>

              {authUser ? (
                <div className="dropdown dropdown-end">
                  <label tabIndex={0} className="btn btn-circle bg-pink-500 text-white">
                    {userName.charAt(0).toUpperCase()}
                  </label>
                  <ul tabIndex={0} className="menu dropdown-content p-4 bg-base-100 rounded-xl shadow-xl w-64">
                    <li><Link to="/dashboard"><FaUser /> Dashboard</Link></li>
                    <li><Link to="/dashboard/books"><FaBook /> My Books</Link></li>
                    <li><Link to="/dashboard/settings"><FaCog /> Settings</Link></li>
                    <li><Logout /></li>
                  </ul>
                </div>
              ) : <Login />}
            </div>
          </div>
        </div>
      </motion.header>

      {/* ================= MOBILE DRAWER ================= */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        >
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            transition={{ duration: 0.22, ease: [0.25, 0.8, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-80 max-w-[85%] h-full bg-white dark:bg-base-200 p-6 rounded-r-3xl"
          >
            <div className="flex justify-between mb-6">
              <h2 className="font-bold">Menu</h2>
              <FaTimes onClick={() => setMobileOpen(false)} />
            </div>

            <div className="relative mb-5">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search books..."
                className="w-full pl-11 py-3 rounded-xl border"
              />
            </div>

            <ul className="menu gap-1">
              {React.Children.map(navItem.props.children, (item) => (
                <li className="rounded-xl hover:bg-pink-50">{item}</li>
              ))}
            </ul>
          </motion.div>
        </div>
      )}

      <div className="h-16" />
    </>
  );
}

export default Navbar;
