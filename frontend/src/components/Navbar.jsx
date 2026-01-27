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

  useEffect(() => {
    const handleScroll = () => setSticky(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (search.trim().length < 2) return;
    const timeout = setTimeout(() => {
      navigate(`/search?q=${search.trim()}`);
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
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
        ${
          sticky
            ? "bg-white/80 dark:bg-base-300/80 backdrop-blur-md shadow-lg"
            : "bg-white dark:bg-base-300"
        }`}
    >
      <div className="max-w-screen-2xl mx-auto px-4 md:px-10">
        <div className="navbar min-h-[64px]">

          {/* LEFT */}
          <div className="navbar-start gap-3">
            {/* MOBILE MENU */}
            <div className="dropdown lg:hidden">
              <label tabIndex={0} className="btn btn-ghost text-xl">
                <FaBars />
              </label>

              <ul
                tabIndex={0}
                className="
                  mt-3 w-64 p-4
                  menu menu-sm
                  dropdown-content
                  bg-base-100 dark:bg-base-200
                  rounded-2xl
                  shadow-2xl
                  border border-base-200 dark:border-base-300
                  space-y-1
                "
              >
                {navItem}
              </ul>
            </div>

            <Link
              to="/"
              className="text-2xl font-extrabold tracking-tight
                bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent"
            >
              BookStore
            </Link>
          </div>

          {/* CENTER (DESKTOP ONLY) */}
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal gap-2 font-medium">
              {navItem}
            </ul>
          </div>

          {/* RIGHT */}
          <div className="navbar-end gap-3">

            {/* SEARCH */}
            <div className="relative hidden md:block">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search books..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="
                  input input-bordered
                  rounded-full
                  w-56 lg:w-64
                  pl-10
                  focus:ring-2 focus:ring-pink-400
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
              <div className="flex items-center gap-2">
                <span className="hidden sm:block text-sm font-semibold">
                  {userName}
                </span>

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
                      menu
                      dropdown-content
                      bg-base-100 dark:bg-base-200
                      rounded-2xl
                      shadow-2xl
                      border border-base-200 dark:border-base-300
                    "
                  >
                    <li className="px-4 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 text-white">
                      Hi, {userName}
                    </li>

                    <div className="divider my-2" />

                    <li>
                      <Link to="/dashboard" className="flex gap-3">
                        <FaUser className="text-pink-500" /> Dashboard
                      </Link>
                    </li>

                    <li>
                      <Link to="/dashboard/books" className="flex gap-3">
                        <FaBook className="text-pink-500" /> My Books
                      </Link>
                    </li>

                    <li>
                      <Link to="/dashboard/settings" className="flex gap-3">
                        <FaCog className="text-pink-500" /> Settings
                      </Link>
                    </li>

                    <div className="divider my-2" />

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
