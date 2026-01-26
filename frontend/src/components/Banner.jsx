import React from "react";
import { useNavigate } from "react-router-dom";
import banner from "../../public/Banner.png";

function Banner() {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("");
  const [showWiki, setShowWiki] = React.useState(false);

  // 1️⃣ Get Started → Login with email autofill
  const handleGetStarted = () => {
  if (!email) return;

  // store email temporarily
  sessionStorage.setItem("loginEmail", email);

  // trigger login modal
  document.getElementById("my_modal_3")?.showModal();
};

  return (
    <>
      <section className="bg-gradient-to-r from-amber-50 via-pink-50 to-rose-100 overflow-hidden">
        <div className="max-w-screen-2xl mx-auto px-4 md:px-20 py-20 md:py-28 flex flex-col-reverse md:flex-row items-center gap-14">

          {/* LEFT CONTENT */}
          <div className="w-full md:w-1/2 space-y-8 text-center md:text-left animate-fadeInUp">

            <h1 className="fredoka text-4xl md:text-6xl font-extrabold text-gray-800 leading-tight">
              Hello, Welcome here to learn{" "}
              <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent animate-gradient">
                Something New Everyday!
              </span>
            </h1>

            <p className="text-gray-600 max-w-xl mx-auto md:mx-0 animate-fadeInUp delay-150">
              Discover free and premium story books designed to inspire creativity,
              boost imagination, and make learning joyful every single day.
            </p>

            {/* EMAIL + GET STARTED */}
            <div className="flex flex-col sm:flex-row items-center gap-4 max-w-md mx-auto md:mx-0 animate-fadeInUp delay-300">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-5 py-3 rounded-full border
                           focus:outline-none focus:ring-2 focus:ring-pink-400
                           transition shadow-sm focus:shadow-lg"
              />

              <button
                onClick={handleGetStarted}
                className="px-8 py-3 rounded-full font-semibold text-white
                           bg-gradient-to-r from-pink-500 to-rose-500
                           hover:from-rose-500 hover:to-pink-500
                           transition-all duration-300
                           hover:scale-105 shadow-lg cursor-pointer"
              >
                Get Started
              </button>
            </div>

            {/* CTA BUTTONS */}
            <div className="flex flex-wrap gap-4 justify-center md:justify-start animate-fadeInUp delay-500">

              {/* Free Books */}
              <button
                onClick={() => navigate("/course?type=free")}
                className="px-6 py-3 rounded-full bg-slate-50 shadow
                           cursor-pointer hover:shadow-lg hover:-translate-y-1 transition hover:bg-slate-300"
              >
                📘 Free Books
              </button>

              {/* Paid Books */}
              <button
                onClick={() => navigate("/course?type=paid")}
                className="px-6 py-3 rounded-full bg-slate-50 cursor-pointer shadow
                           hover:shadow-lg hover:-translate-y-1 transition hover:bg-slate-300"
              >
                🔒 Paid Books
              </button>

              {/* Learn More */}
              <button
                onClick={() => setShowWiki(true)}
                className="px-6 py-3 rounded-full border border-gray-300 bg-slate-50
                           hover:bg-slate-300 cursor-pointer hover:-translate-y-1 transition"
              >
                Learn More
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
         <div className="w-full md:w-1/2 flex justify-center items-center animate-float relative">

  {/* Glow / Gradient Halo */}
  <div className="absolute -inset-6 bg-gradient-to-r from-amber-300/40 via-orange-200/30 to-pink-300/40 
                  blur-3xl rounded-full"></div>

  {/* Image Card */}
  <div className="relative">
    <img
      src={banner}
      alt="Books Banner"
      className="
        w-full max-w-lg
        rounded-3xl
        shadow-[0_30px_60px_-15px_rgba(0,0,0,0.35)]
        ring-1 ring-white/30
        hover:scale-105 hover:rotate-1
        transition-all duration-700 ease-out
      "
    />

    {/* Glass reflection */}
    <div className="absolute inset-0 rounded-3xl 
                    bg-gradient-to-tr from-white/10 to-transparent 
                    pointer-events-none"></div>
  </div>

</div>

        </div>
      </section>

      {/* 📖 WIKIPEDIA IFRAME MODAL */}
      {showWiki && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl w-[95%] md:w-[75%] h-[85%] relative shadow-2xl">

            <button
              onClick={() => setShowWiki(false)}
              className="absolute top-4 right-4 text-xl font-bold
                         bg-gray-100 hover:bg-gray-200 rounded-full
                         w-10 h-10 flex items-center justify-center"
            >
              ✕
            </button>

            <iframe
              src="https://en.wikipedia.org/wiki/Book"
              title="Learn More"
              className="w-full h-full rounded-2xl"
            />
          </div>
        </div>
      )}
    </>
  );
}

export default Banner;
