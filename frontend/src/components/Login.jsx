import React, { useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthProvider";

function Login() {
  const { setAuthUser } = useAuth();
  const [searchParams] = useSearchParams();

  const modalOpenedRef = useRef(false); // ✅ prevent reopen flicker

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  // ✅ AUTO OPEN MODAL ONCE + PREFILL EMAIL
 useEffect(() => {
  const savedEmail = sessionStorage.getItem("loginEmail");
  const modal = document.getElementById("my_modal_3");

  if (savedEmail && modal && !modalOpenedRef.current) {
    setValue("email", savedEmail);
    modal.showModal();
    modalOpenedRef.current = true;
    sessionStorage.removeItem("loginEmail"); // cleanup
  }
}, [setValue]);


  // ✅ LOGIN HANDLER
  const onSubmit = async (data) => {
    try {
      const res = await axios.post(
        "https://bookstore-host-l2xo.onrender.com/users/login",
        {
          email: data.email,
          password: data.password,
        }
      );

      // Save user
      localStorage.setItem("Users", JSON.stringify(res.data));
      setAuthUser(res.data);

      toast.success("Login successful!");

      // Close modal
      document.getElementById("my_modal_3").close();

      // Optional: remove email from URL to avoid future re-open
      window.history.replaceState({}, "", "/login");

    } catch (error) {
      toast.error(
        error.response?.data?.message || "Invalid email or password"
      );
    }
  };

  return (
    <div>
      {/* MANUAL LOGIN BUTTON */}
      <button
        onClick={() => document.getElementById("my_modal_3").showModal()}
        className="px-6 py-2 rounded-full
                   bg-gradient-to-r from-pink-500 to-rose-500
                   text-white font-semibold
                   hover:scale-105 transition cursor-pointer"
      >
        Login
      </button>

      {/* MODAL */}
      <dialog id="my_modal_3" className="modal">
        <div className="modal-box max-w-md rounded-2xl shadow-2xl">

          {/* CLOSE BUTTON */}
          <form method="dialog">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-3 top-3">
              ✕
            </button>
          </form>

          {/* HEADER */}
          <h3 className="text-2xl font-bold text-center text-gray-800 mb-2">
            Welcome Back 👋
          </h3>
          <p className="text-center text-gray-500 mb-6">
            Please login to your account
          </p>

          {/* FORM */}
          <form onSubmit={handleSubmit(onSubmit)}>

            {/* EMAIL */}
            <div className="mb-4">
              <label className="text-sm font-medium text-gray-600">
                Email Address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Invalid email address",
                  },
                })}
                className="w-full mt-1 px-4 py-2 border rounded-lg
                           focus:ring-2 focus:ring-pink-400"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* PASSWORD */}
            <div className="mb-6">
              <label className="text-sm font-medium text-gray-600">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
                className="w-full mt-1 px-4 py-2 border rounded-lg
                           focus:ring-2 focus:ring-pink-400"
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              className="w-full py-2 rounded-lg
                         bg-pink-600 text-white font-semibold
                         hover:bg-pink-700 transition cursor-pointer"
            >
              Login
            </button>
          </form>

          {/* SIGNUP */}
          <div className="text-center mt-4">
            <p className="text-sm text-gray-600 mb-2">
              Don’t have an account?
            </p>
            <Link
              to="/signup"
              className="inline-block px-6 py-2 rounded-full
                         border-2 border-pink-500
                         text-pink-600 font-semibold
                         hover:bg-pink-500 hover:text-white transition"
            >
              Signup Now
            </Link>
          </div>

        </div>
      </dialog>
    </div>
  );
}

export default Login;
