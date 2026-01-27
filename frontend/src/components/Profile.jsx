import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiUser, FiMail, FiSave, FiCamera } from "react-icons/fi";
import { useAuth } from "../context/AuthProvider";
import { toast } from "react-hot-toast";

function Profile() {
  const { authUser, setAuthUser } = useAuth();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [avatar, setAvatar] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (authUser?.user) {
      setFullName(authUser.user.fullName || "");
      setEmail(authUser.user.email || "");
      setAvatar(authUser.user.avatar || null);
    }
  }, [authUser]);

  const initials =
    fullName
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "U";

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatar(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const updatedUser = {
      ...authUser,
      user: {
        ...authUser.user,
        fullName,
        email,
        avatar,
      },
    };

    setAuthUser(updatedUser);
    toast.success("Profile updated successfully 🚀");
    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-3xl mx-auto px-2 sm:px-4"
    >
      {/* ===== HEADER ===== */}
      <div className="relative bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
          {/* AVATAR */}
          <div className="relative shrink-0">
            {avatar ? (
              <img
                src={avatar}
                alt="avatar"
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-4 border-white"
              />
            ) : (
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white text-indigo-600 flex items-center justify-center text-3xl font-bold">
                {initials}
              </div>
            )}

            <label className="absolute -bottom-1 -right-1 bg-white p-2 rounded-full shadow cursor-pointer">
              <FiCamera className="text-indigo-600 text-sm" />
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarChange}
              />
            </label>
          </div>

          {/* USER INFO */}
          <div className="text-white">
            <h1 className="text-xl sm:text-2xl font-bold">
              {fullName || "Your Name"}
            </h1>
            <p className="text-blue-100 text-sm break-all">
              {email}
            </p>
          </div>
        </div>
      </div>

      {/* ===== FORM ===== */}
      <form
        onSubmit={handleSubmit}
        className="
          bg-white mt-6 sm:mt-8
          p-5 sm:p-8
          rounded-3xl shadow-xl
          space-y-6
          border border-gray-100
        "
      >
        <h2 className="text-lg sm:text-xl font-bold text-gray-800">
          Personal Information
        </h2>

        {/* FULL NAME */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-600">
            Full Name
          </label>

          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-50 focus-within:bg-white focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition">
            <FiUser className="text-gray-400 text-lg" />
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="bg-transparent outline-none flex-1 text-gray-800"
              placeholder="John Doe"
              required
            />
          </div>

          <p className="text-xs text-gray-400">
            This name will be visible on your profile
          </p>
        </div>

        {/* EMAIL */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-600">
            Email Address
          </label>

          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-50 focus-within:bg-white focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500 transition">
            <FiMail className="text-gray-400 text-lg" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-transparent outline-none flex-1 text-gray-800"
              placeholder="you@example.com"
              required
            />
          </div>

          <p className="text-xs text-gray-400">
            We’ll never share your email
          </p>
        </div>

        {/* SAVE BUTTON */}
        <button
          type="submit"
          disabled={loading}
          className="
            w-full flex items-center justify-center gap-3
            py-3 rounded-xl
            bg-gradient-to-r from-blue-600 to-indigo-600
            text-white font-semibold
            shadow-lg
            hover:shadow-xl
            active:scale-95
            disabled:opacity-60
            transition
          "
        >
          {loading ? (
            <>
              <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <FiSave />
              Save Changes
            </>
          )}
        </button>
      </form>
    </motion.div>
  );
}

export default Profile;
