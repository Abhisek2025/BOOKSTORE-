import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import { AiFillHome, AiOutlineCheckCircle } from "react-icons/ai";

function Signup() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch("password");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [success, setSuccess] = useState(false); // ✅ success state

  const onSubmit = async (data) => {
    const userInfo = {
      fullName: data.fullName,
      email: data.email,
      password: data.password,
    };

    try {
      await axios.post(
        "https://bookstore-host-l2xo.onrender.com/users/signup",
        userInfo
      );

      toast.success("Account created successfully! Please login.");
      setSuccess(true); // ✅ trigger success animation

      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (error) {
      toast.error(error.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-rose-100 to-amber-100 px-4">

      {/* CARD */}
      <div className="
        w-full max-w-md
        bg-white/90 backdrop-blur-xl
        p-6 sm:p-8
        rounded-3xl shadow-2xl
      ">

        {/* HEADER */}
        <div className="text-center mb-6">
          <h2 className="
            text-3xl sm:text-4xl font-extrabold
            bg-gradient-to-r from-pink-500 to-rose-500
            bg-clip-text text-transparent
          ">
            Join the Reading Journey 📚
          </h2>
          <p className="text-gray-500 mt-2 text-sm">
            Create your free account and start exploring books
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          {/* FULL NAME */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-600">
              Full Name
            </label>
            <input
              type="text"
              placeholder="John Doe"
              {...register("fullName", { required: "Full name is required" })}
              className="w-full px-4 py-3 rounded-xl border border-gray-200
                         outline-none transition-all duration-300
                         focus:border-pink-400 focus:ring-2 focus:ring-pink-400/40"
            />
            {errors.fullName && (
              <p className="text-red-500 text-xs mt-1">
                {errors.fullName.message}
              </p>
            )}
          </div>

          {/* EMAIL */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-600">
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
              className="w-full px-4 py-3 rounded-xl border border-gray-200
                         outline-none transition-all duration-300
                         focus:border-pink-400 focus:ring-2 focus:ring-pink-400/40"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* PASSWORD */}
          <div className="relative">
            <label className="block mb-1 text-sm font-medium text-gray-600">
              Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Minimum 6 characters" },
              })}
              className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-200
                         outline-none transition-all duration-300
                         focus:border-pink-400 focus:ring-2 focus:ring-pink-400/40"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-9 text-gray-500 hover:text-pink-500 transition"
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="relative">
            <label className="block mb-1 text-sm font-medium text-gray-600">
              Confirm Password
            </label>
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="••••••••"
              {...register("confirmPassword", {
                required: "Confirm password is required",
                validate: (value) =>
                  value === password || "Passwords do not match",
              })}
              className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-200
                         outline-none transition-all duration-300
                         focus:border-pink-400 focus:ring-2 focus:ring-pink-400/40"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-4 top-9 text-gray-500 hover:text-pink-500 transition"
            >
              {showConfirmPassword ? "🙈" : "👁️"}
            </button>
            {errors.confirmPassword && (
              <p className="text-red-500 text-xs mt-1">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* SUBMIT / SUCCESS */}
          {!success ? (
            <button
              type="submit"
              className="w-full py-3 rounded-xl
                         bg-gradient-to-r from-pink-500 to-rose-500
                         text-white font-semibold
                         shadow-md hover:shadow-lg
                         hover:scale-[1.02]
                         transition-all duration-300"
            >
              Create Account
            </button>
          ) : (
            <div
              className="w-full py-3 rounded-xl bg-green-500 text-white
                         flex items-center justify-center gap-2
                         animate-[scaleIn_0.4s_ease-out]"
            >
              <AiOutlineCheckCircle
                size={26}
                className="animate-[checkPop_0.5s_ease-out]"
              />
              <span className="font-semibold">Account Created</span>
            </div>
          )}
        </form>

        {/* FOOTER */}
        <p className="text-center text-sm text-gray-600 mt-6">
          Already a member?
          <Link to="/" className="ml-1 font-semibold text-pink-600 hover:underline">
            Log in
          </Link>
        </p>
      </div>

      {/* HOME BUTTON */}
      <Link
        to="/"
        className="fixed bottom-6 right-6 z-50
                   bg-gradient-to-r from-pink-500 to-rose-500
                   text-white p-4 rounded-full
                   shadow-lg hover:shadow-2xl
                   transition-all duration-300
                   hover:scale-110 active:scale-95"
        title="Back to Home"
      >
        <AiFillHome size={26} />
      </Link>
    </div>
  );
}

export default Signup;
