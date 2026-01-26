import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaUsers, FaTwitter, FaLinkedinIn, FaGlobe } from "react-icons/fa";

function AnimatedCounter({ end }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const increment = end / (duration / 16);

    const counter = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(counter);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(counter);
  }, [end]);

  return <>{count.toLocaleString()}+</>;
}

function About() {
  useEffect(() => {
    document.title = "About Us | BookStore – Learn, Read & Grow";
  }, []);

  return (
    <section className="bg-gradient-to-b from-amber-50 to-white min-h-screen">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-20 py-20">
        {/* HERO */}
        <header className="text-center mb-24">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
            About <span className="text-pink-500">BookStore</span>
          </h1>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            A modern reading platform designed to inspire learning, creativity,
            and curiosity.
          </p>

          <div className="mt-6 flex justify-center gap-4">
            <Link to="/course" className="btn btn-primary">
              Explore Books
            </Link>
            <Link to="/signup" className="btn btn-outline btn-secondary">
              Join Free
            </Link>
          </div>
        </header>

        {/* MISSION */}
        <section className="grid md:grid-cols-2 gap-16 items-center mb-32">
          <div>
            <h2 className="text-3xl font-bold mb-4">Our Mission 📚</h2>
            <p className="text-gray-600 leading-relaxed">
              BookStore exists to make quality reading accessible to everyone —
              anytime, anywhere.
            </p>
            <p className="mt-4 text-gray-600">
              From{" "}
              <span className="text-pink-500 font-semibold">free books</span> to{" "}
              <span className="text-pink-500 font-semibold">
                premium content
              </span>
              , we help readers grow every day.
            </p>
          </div>

          {/* Animated Counters */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow text-center">
              <h3 className="text-3xl font-bold text-pink-500">
                <AnimatedCounter end={1200} />
              </h3>
              <p className="text-gray-600 mt-1">Books Available</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow text-center">
              <h3 className="text-3xl font-bold text-pink-500">
                <AnimatedCounter end={850} />
              </h3>
              <p className="text-gray-600 mt-1">Active Readers</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow text-center">
              <h3 className="text-3xl font-bold text-pink-500">24/7</h3>
              <p className="text-gray-600 mt-1">Access</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow text-center">
              <h3 className="text-3xl font-bold text-pink-500">100%</h3>
              <p className="text-gray-600 mt-1">Free Start</p>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="mb-32">
          <h2 className="text-3xl font-bold text-center mb-12">
            What Our Platform Offers 🚀
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              "📖 Online Reading",
              "🔍 Smart Book Search",
              "❤️ Personalized Recommendations",
              "☁️ Cloud Access Anywhere",
            ].map((feature, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-xl shadow text-center hover:shadow-xl transition"
              >
                <p className="text-gray-700">{feature}</p>
              </div>
            ))}
          </div>
        </section>

        {/* TEAM */}
        <section className="mb-32">
          <h2 className="flex items-center justify-center gap-3 text-3xl font-bold text-center mb-12">
            <FaUsers className="text-pink-500" />
            Meet the Team
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Abhisek", role: "Founder" },
              { name: "Riya", role: "Content Lead" },
              { name: "Aman", role: "Developer" },
              { name: "Sneha", role: "Designer" },
            ].map((member, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition text-center"
              >
                <img
                  src={`https://api.dicebear.com/7.x/initials/svg?seed=${member.name}`}
                  alt={member.name}
                  loading="lazy"
                  className="w-20 h-20 mx-auto rounded-full mb-4"
                />
                <h4 className="font-semibold">{member.name}</h4>
                <p className="text-sm text-gray-500 mb-3">{member.role}</p>

                {/* Social Links */}
                <div className="flex justify-center gap-4 text-xl">
                  <a
                    href="https://twitter.com/yourprofile"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-pink-500"
                  >
                    <FaTwitter />
                  </a>

                  <a
                    href="https://linkedin.com/in/yourprofile"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-pink-500"
                  >
                    <FaLinkedinIn />
                  </a>

                  <a
                    href="https://yourwebsite.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-pink-500"
                  >
                    <FaGlobe />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TRUST */}
        <section className="text-center">
          <h2 className="text-3xl font-bold mb-4">
            Built for Readers, By Readers ❤️
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Secure authentication, fast performance, clean UI, and constantly
            growing content — BookStore is designed as a modern web application
            you can trust.
          </p>
        </section>
      </div>
    </section>
  );
}

export default About;
