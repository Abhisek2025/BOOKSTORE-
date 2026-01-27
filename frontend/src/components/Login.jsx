import React, { useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthProvider";

function Login() {
  const { setAuthUser } = useAuth();
  const [searchParams] = useSearchParams();

  const modalOpenedRef = useRef(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  /* ===== AUTO OPEN MODAL + PREFILL ===== */
  useEffect(() => {
    const savedEmail = sessionStorage.getItem("loginEmail");
    const modal = document.getElementById("my_modal_3");

    if (savedEmail && modal && !modalOpenedRef.current) {
      setValue("email", savedEmail);
      modal.showModal();
      modalOpenedRef.current = true;
      sessionStorage.removeItem("loginEmail");
    }
  }, [setValue]);

  /* ===== LOGIN HANDLER (UNCHANGED) ===== */
  const onSubmit = async (data) => {
    try {
      const res = await axios.post(
        "https://bookstore-host-l2xo.onrender.com/users/login",
        {
          email: data.email,
          password: data.password,
        }
      );

      localStorage.setItem("Users", JSON.stringify(res.data));
      setAuthUser(res.data);

      toast.success("Login successful!");
      document.getElementById("my_modal_3").close();
      window.history.replaceState({}, "", "/login");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Invalid email or password"
      );
    }
  };

  return (
    <div>
      {/* LOGIN BUTTON */}
      <button
        onClick={() => document.getElementById("my_modal_3").showModal()}
        className="
          px-6 py-2 rounded-full
          bg-gradient-to-r from-pink-500 to-rose-500
          text-white font-semibold
          shadow-md
          hover:shadow-lg hover:scale-105
          transition-all duration-300
        "
      >
        Login
      </button>

      {/* MODAL */}
      <dialog id="my_modal_3" className="modal">
        <div
          className="
            modal-box
            w-[90%] max-w-md
            p-6 sm:p-8
            rounded-3xl
            bg-white/90
            backdrop-blur-xl
            shadow-2xl
          "
        >
          {/* CLOSE */}
          <form method="dialog">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-4 top-4">
              ✕
            </button>
          </form>

          {/* HEADER */}
          <div className="text-center mb-6">
            <h3
              className="
                text-2xl sm:text-3xl font-bold
                bg-gradient-to-r from-pink-500 to-rose-500
                bg-clip-text text-transparent
              "
            >
              Welcome Back 👋
            </h3>
            <p className="text-gray-500 text-sm mt-1">
              Login to continue to BookStore
            </p>
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

            {/* EMAIL */}
            <div>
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
                className="
                  w-full mt-1 px-4 py-3
                  rounded-xl border border-gray-200
                  outline-none
                  transition-all duration-300
                  focus:border-pink-400
                  focus:ring-2 focus:ring-pink-400/40
                "
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* PASSWORD */}
            <div>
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
                className="
                  w-full mt-1 px-4 py-3
                  rounded-xl border border-gray-200
                  outline-none
                  transition-all duration-300
                  focus:border-pink-400
                  focus:ring-2 focus:ring-pink-400/40
                "
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              className="
                w-full py-3 rounded-xl
                bg-gradient-to-r from-pink-500 to-rose-500
                text-white font-semibold
                shadow-md
                hover:shadow-lg hover:scale-[1.02]
                transition-all duration-300
              "
            >
              Log in
            </button>
          </form>

          {/* SIGNUP */}
          <div className="text-center mt-6">
            <p className="text-sm text-gray-600 mb-2">
              Don’t have an account?
            </p>
            <Link
              to="/signup"
              className="
                inline-block px-6 py-2 rounded-full
                border-2 border-pink-500
                text-pink-600 font-semibold
                hover:bg-pink-500 hover:text-white
                transition-all duration-300
              "
            >
              Sign up
            </Link>
          </div>
        </div>
      </dialog>
    </div>
  );
}

export default Login;
