import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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
} from "react-icons/fa";

function Navbar() {
  const [sticky, setSticky] = useState(false);
  const { authUser } = useAuth();
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const userName = authUser?.user?.fullName || authUser?.fullName || "";

  // Sticky navbar
  useEffect(() => {
    const handleScroll = () => setSticky(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Debounced search
  useEffect(() => {
    if (search.trim().length < 2) return;

    const timeout = setTimeout(() => {
      navigate(`/search?q=${search.trim()}`);
    }, 400);

    return () => clearTimeout(timeout);
  }, [search, navigate]);

  const navItem = (
    <>
      <li>
        <Link to="/">Home</Link>
      </li>
      <li>
        <Link to="/course">Course</Link>
      </li>
      <li>
        <Link to="/contact">Contact</Link>
      </li>
      <li>
        <Link to="/about">About</Link>
      </li>
      <li>
        <Link to="/career">Career</Link>
      </li>
    </>
  );

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
      ${
        sticky
          ? "bg-white/80 dark:bg-base-300/80 backdrop-blur-md shadow-lg"
          : "bg-white dark:bg-base-300"
      }`}
    >
      <div className="px-4 mx-auto max-w-screen-2xl md:px-20">
        <div className="py-2 navbar">
          {/* LEFT */}
          <div className="navbar-start gap-2">
            <div className="dropdown">
              <label tabIndex={0} className="btn btn-ghost lg:hidden text-xl">
                <FaBars />
              </label>

              <ul className="p-4 mt-3 shadow-xl menu menu-sm dropdown-content bg-base-100 dark:bg-base-200 rounded-2xl w-56">
                {navItem}
              </ul>
            </div>

            <Link
              to="/"
              className="text-2xl font-extrabold tracking-tight text-transparent bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text"
            >
              BookStore
            </Link>
          </div>

          {/* CENTER */}
          <div className="hidden navbar-center lg:flex">
            <ul
  className="
    mt-3 p-3
    w-60
    menu menu-sm
    dropdown-content
    bg-base-100 dark:bg-base-200
    rounded-2xl
    shadow-2xl
    border border-base-200 dark:border-base-300
    backdrop-blur-md
    space-y-1
    z-50
    animate-fadeIn
  "
>
  {navItem}
</ul>

          </div>

          {/* RIGHT */}
          <div className="gap-4 navbar-end">
            {/* SEARCH */}
            <div className="relative hidden md:block">
              <FaSearch className="absolute text-gray-400 -translate-y-1/2 left-4 top-1/2" />
              <input
                type="text"
                placeholder="Search books..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-60 pl-10 rounded-full input input-bordered focus:ring-2 focus:ring-pink-400"
              />
            </div>

            {/* THEME TOGGLE (DaisyUI) */}
            <label className="swap swap-rotate">
              <input
                type="checkbox"
                className="theme-controller"
                value="dark"
              />
              <FaSun className="swap-off text-xl text-yellow-500" />
              <FaMoon className="swap-on text-xl text-indigo-400" />
            </label>

            {/* AUTH */}
            {authUser ? (
              <div className="flex items-center gap-3">
                {/* USER NAME ONLY */}
                <div className="hidden sm:block">
                  <p className="text-sm font-semibold">{userName}</p>
                </div>

                {/* AVATAR DROPDOWN */}
                <div className="dropdown dropdown-end">
                  <label
                    tabIndex={0}
                    className="btn btn-circle bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold"
                  >
                    {userName.charAt(0).toUpperCase()}
                  </label>

                  <ul
                    tabIndex={0}
                    className="w-64 p-4 mt-3 shadow-xl menu dropdown-content bg-base-100 dark:bg-base-200 rounded-2xl"
                  >
                    {/* NAME ONLY */}
                    <li className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-4 py-2 rounded-full shadow">
                      <span className="w-8 h-8 rounded-full bg-white/30 flex items-center justify-center font-bold uppercase">
                        {userName?.charAt(0)}
                      </span>
                      <span className="text-sm font-semibold">
                        Hi, {userName}
                      </span>
                    </li>

                    <div className="my-2 divider"></div>

                    {/* DASHBOARD LINKS */}
                    <li>
                      <Link to="/dashboard" className="flex items-center gap-3">
                        <FaUser className="text-pink-500" />
                        Dashboard
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="/dashboard/profile"
                        className="flex items-center gap-3"
                      >
                        <FaUser className="text-pink-500" />
                        Profile
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="/dashboard/books"
                        className="flex items-center gap-3"
                      >
                        <FaBook className="text-pink-500" />
                        My Books
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="/dashboard/settings"
                        className="flex items-center gap-3"
                      >
                        <FaCog className="text-pink-500" />
                        Settings
                      </Link>
                    </li>

                    <div className="my-2 divider"></div>

                    {/* LOGOUT */}
                    <li>
                      <Logout />
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              <Login />
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
