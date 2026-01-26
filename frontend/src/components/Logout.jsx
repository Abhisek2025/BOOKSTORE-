import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";
import { toast } from "react-hot-toast";
import { FiLogOut } from "react-icons/fi";

function Logout() {
  const { setAuthUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("Users");
    setAuthUser(null);

    toast.success("Logged out successfully 👋");
    navigate("/");
  };

  return (
    <button
      onClick={handleLogout}
      aria-label="Logout"
      className="
        group
        flex items-center gap-3
        px-5 py-2.5
        bg-gradient-to-r from-red-500 to-red-600
        text-white cursor-pointer text-sm font-semibold
        rounded-xl
        shadow-lg
        hover:from-red-600 hover:to-red-700
        hover:shadow-red-400/40
        active:scale-95
        transition-all duration-300 ease-out
        focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2
      "
    >
      {/* Icon */}
      <span
        className="
          flex items-center justify-center
          w-8 h-8
          rounded-full
          bg-white/20
          group-hover:rotate-12 group-hover:scale-110
          transition-transform duration-300
        "
      >
        <FiLogOut size={18} />
      </span>

      {/* Text */}
      <span className="tracking-wide">Logout</span>
    </button>
  );
}

export default Logout;
