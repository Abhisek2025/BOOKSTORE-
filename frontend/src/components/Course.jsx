import BookCard from "./BookCard";
import LockedBook from "./LockedBook";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthProvider";
import axios from "axios";

function Course() {
  const [books, setBooks] = useState([]);
  const [filter, setFilter] = useState("All");
  const { authUser } = useAuth();

  useEffect(() => {
    const getBooks = async () => {
      try {
        const res = await axios.get("https://bookstore-host-l2xo.onrender.com/books");
        setBooks(res.data);
      } catch (error) {
        console.log("Error fetching books:", error.message);
      }
    };
    getBooks();
  }, []);

  const isLoading = books.length === 0;

  const filteredBooks =
    filter === "All" ? books : books.filter((b) => b.category === filter);

  const freeBooks = filteredBooks.filter((b) => b.category === "Free");
  const paidBooks = filteredBooks.filter((b) => b.category === "Paid");

  return (
    <>
      {/* HERO */}
      <section className="bg-gradient-to-r from-pink-50 via-rose-50 to-amber-50">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-20 pt-28 pb-16">
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-800">
            We’re delighted to have you{" "}
            <span className="text-transparent bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text">
              Here!
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-gray-600">
            Explore free books instantly and unlock premium content by logging in.
          </p>

          <Link to="/">
            <button className="mt-8 px-6 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-pink-500 to-rose-500 shadow hover:scale-105 transition">
              ← Back to Home
            </button>
          </Link>
        </div>
      </section>

      {/* FILTER BAR (NO SEARCH, NO LINE) */}
      <section className="sticky top-[72px] z-30 bg-white/90 backdrop-blur">
        <div className="max-w-screen-2xl mx-auto px-6 md:px-20 py-4 flex gap-4">
          {["All", "Free", "Paid"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition
                ${
                  filter === cat
                    ? "bg-pink-500 text-white"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
            >
              {cat} Books
            </button>
          ))}
        </div>
      </section>

      {/* FREE BOOKS */}
      <section className="max-w-screen-2xl mx-auto px-6 md:px-20 mt-16">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">
          Free Books
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {isLoading &&
            Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-64 rounded-xl bg-gray-100 animate-pulse"
              />
            ))}

          {!isLoading &&
            freeBooks.map((item) => (
              <div
                key={item._id}
                className="transition hover:-translate-y-1"
              >
                <BookCard book={item} />
              </div>
            ))}
        </div>
      </section>

      {/* PAID BOOKS */}
      <section className="max-w-screen-2xl mx-auto px-6 md:px-20 mt-24 mb-24">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">
          Premium Books
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {isLoading &&
            Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-64 rounded-xl bg-gray-100 animate-pulse"
              />
            ))}

          {!isLoading &&
            paidBooks.map((item) => (
              <div
                key={item._id}
                className="transition hover:-translate-y-1"
              >
                {authUser ? (
                  <BookCard book={item} />
                ) : (
                  <LockedBook book={item} />
                )}
              </div>
            ))}
        </div>
      </section>
    </>
  );
}

export default Course;
