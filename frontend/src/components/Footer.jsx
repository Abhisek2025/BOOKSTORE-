import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import {
  FaGlobe,
  FaTwitter,
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa";


function Footer() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async () => {
    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "https://bookstore-host-l2xo.onrender.com/api/footer/subscribe",
        { email }
      );

      toast.success(res.data.message || "Subscribed successfully 🎉");
      setEmail("");
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || "Subscription failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="mt-20 bg-base-200 text-base-content">
      <div className="px-6 pt-16 mx-auto max-w-screen-2xl md:px-20">

        {/* TOP GRID */}
        <div className="grid grid-cols-1 gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* BRAND */}
          <div>
            <Link to="/">
            <h2 className="text-3xl font-extrabold text-transparent bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text">
              BookStore
            </h2>
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-gray-500">
              Discover, read, and grow with stories that inspire imagination,
              creativity, and knowledge.
            </p>

            {/* SOCIAL ICONS */}
          <div className="flex gap-4 mt-6 text-xl">
  {[
  { icon: <FaGlobe />, link: "https://yourwebsite.com" },
  { icon: <FaTwitter />, link: "https://twitter.com/yourprofile" },
  { icon: <FaFacebookF />, link: "https://facebook.com/yourpage" },
  { icon: <FaInstagram />, link: "https://www.instagram.com/abhisek_334_?igsh=MTliNjJwcXk3ZmF1bA%3D%3D" },
].map((item, index) => (
    <a
      key={index}
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      className="p-2 transition-all duration-300 bg-white rounded-full shadow cursor-pointer hover:bg-pink-500 hover:text-white hover:-translate-y-1"
    >
      {item.icon}
    </a>
  ))}
</div>


          </div>

          {/* SERVICES */}
          <div>
            <h6 className="mb-4 text-lg font-semibold text-gray-900">Services</h6>
            <ul className="space-y-2 text-sm text-gray-500">
              <li className="transition cursor-pointer hover:text-pink-500">
                Online Reading
              </li>
              <Link to="/course"><li className="transition cursor-pointer hover:text-pink-500">
                Free Books
              </li>
              </Link>
              <li className="pt-2 transition cursor-pointer hover:text-pink-500"><Link to="/signup">
                Premium Access
                </Link>
              </li>
              <li className="transition cursor-pointer hover:text-pink-500">
                Book Recommendations
              </li>
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h6 className="mb-4 text-lg font-semibold">Company</h6>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>
                <Link to="/about" className="transition hover:text-pink-500">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-pink-500">
                  Contact
                </Link>
              </li>
              <li className="transition cursor-pointer hover:text-pink-500">
                <Link to="/career">
                Careers
                </Link>
              </li>
              <li className="transition cursor-pointer hover:text-pink-500"> <Link to="/course">
                Course
                </Link>
              </li>
            </ul>
          </div>

          {/* NEWSLETTER */}
          <div>
            <h6 className="mb-4 text-lg font-semibold">Stay Updated</h6>
            <p className="mb-4 text-sm text-gray-500">
              Subscribe to get the latest book updates and offers.
            </p>

            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
              />

              <button
                onClick={handleSubscribe}
                disabled={loading}
                className="px-4 py-2 font-semibold text-white transition bg-pink-500 rounded-lg hover:bg-pink-600 disabled:opacity-60"
              >
                {loading ? "Joining..." : "Join"}
              </button>
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-base-300"></div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col items-center justify-between gap-3 py-6 text-sm text-gray-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-gray-700">BookStore</span>. All
            rights reserved.
          </p>

<div className="flex gap-4">
  {[
    { label: "Terms", to: "/terms" },
    { label: "Privacy", to: "/privacy" },
    { label: "Cookies", to: "/cookies" },
  ].map((item, i) => (
    <motion.div
      key={i}
      whileHover={{ y: -2 }}
      className="cursor-pointer"
    >
      <Link to={item.to} className="hover:text-pink-500 transition">
        {item.label}
      </Link>
    </motion.div>
  ))}
</div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;
