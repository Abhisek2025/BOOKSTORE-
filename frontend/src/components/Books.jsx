import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { FiBookOpen, FiSearch } from "react-icons/fi";

function Books() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 🔹 FETCH BOOKS FROM API
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get("https://bookstore-host-l2xo.onrender.com/books");
        setBooks(res.data);
      } catch (err) {
        setError("Failed to load books");
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  const statusStyle = (status) => {
    switch (status) {
      case "Completed":
        return "bg-emerald-100 text-emerald-700";
      case "Reading":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-slate-100 text-slate-600";
    }
  };

  // 🔹 LOADING STATE
  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-10 shadow text-center">
        <p className="text-slate-500">Loading books...</p>
      </div>
    );
  }

  // 🔹 ERROR STATE
  if (error) {
    return (
      <div className="bg-white rounded-2xl p-10 shadow text-center text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div>
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h1 className="text-2xl font-bold text-slate-800">My Books</h1>

        {/* SEARCH */}
        <div className="relative w-full md:w-72">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search books..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
              w-full pl-10 pr-4 py-2 rounded-xl
              bg-slate-100 outline-none
              focus:ring-2 focus:ring-blue-500
            "
          />
        </div>
      </div>

      {/* EMPTY STATE */}
      {filteredBooks.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 text-center shadow">
          <FiBookOpen className="mx-auto text-4xl text-slate-400 mb-3" />
          <p className="text-slate-500">No books found</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBooks.map((book, index) => (
            <motion.div
              key={book._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -4 }}
              className="
                bg-white rounded-2xl shadow-md
                p-5 border border-slate-100
                hover:shadow-xl transition
              "
            >
              {/* ICON */}
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-4">
                <FiBookOpen />
              </div>

              {/* TITLE */}
              <h3 className="font-semibold text-slate-800 mb-1">
                {book.title}
              </h3>

              {/* STATUS */}
              <span
                className={`inline-block text-xs px-3 py-1 rounded-full mb-4 ${statusStyle(
                  book.status
                )}`}
              >
                {book.status}
              </span>

              {/* PROGRESS */}
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div
                  className="h-2 rounded-full bg-blue-500 transition-all"
                  style={{ width: `${book.progress || 0}%` }}
                />
              </div>

              <p className="text-xs text-slate-500 mt-2">
                Progress: {book.progress || 0}%
              </p>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Books;
