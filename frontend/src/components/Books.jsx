import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { FiSearch, FiShoppingCart } from "react-icons/fi";

function Books() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [cart, setCart] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get(
          "https://bookstore-host-l2xo.onrender.com/books"
        );
        setBooks(res.data);
      } catch (err) {
        setError("Failed to load books");
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  const addToCart = (book) => {
    if (cart.find((item) => item._id === book._id)) return;
    setCart([...cart, book]);
  };

  const filteredBooks = books
    .filter(
      (book) =>
        book.title?.toLowerCase().includes(search.toLowerCase()) ||
        book.name?.toLowerCase().includes(search.toLowerCase())
    )
    .filter((book) => {
      if (filter === "free") return book.price === 0 || book.category === "Free";
      if (filter === "paid") return book.price > 0;
      return true;
    });

  /* ---------------- LOADING ---------------- */
  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="h-64 rounded-2xl bg-slate-200 animate-pulse"
          />
        ))}
      </div>
    );
  }

  /* ---------------- ERROR ---------------- */
  if (error) {
    return (
      <div className="bg-white rounded-2xl p-10 shadow text-center text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800">
          📚 Books Collection
        </h1>

        {/* CART */}
        <div className="flex items-center gap-2 bg-pink-500 text-white px-4 py-2 rounded-full font-semibold self-start">
          <FiShoppingCart />
          {cart.length}
        </div>
      </div>

      {/* FILTER + SEARCH */}
      <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
        {/* FILTERS */}
        <div className="flex gap-3 overflow-x-auto pb-1">
          {["all", "free", "paid"].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`
                px-5 py-2 rounded-full font-medium whitespace-nowrap
                transition
                ${
                  filter === type
                    ? "bg-pink-500 text-white shadow"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }
              `}
            >
              {type === "all" && "All Books"}
              {type === "free" && "Free"}
              {type === "paid" && "Paid"}
            </button>
          ))}
        </div>

        {/* SEARCH */}
        <div className="relative w-full sm:max-w-sm">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by title or author..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
              w-full pl-11 pr-4 py-3 rounded-full
              bg-slate-100 outline-none
              focus:ring-2 focus:ring-pink-500
            "
          />
        </div>
      </div>

      {/* EMPTY */}
      {filteredBooks.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow">
          <p className="text-slate-500 text-lg">No books found 📭</p>
        </div>
      ) : (
        <div
          className="
            grid gap-6
            grid-cols-2
            sm:grid-cols-3
            lg:grid-cols-4
          "
        >
          {filteredBooks.map((book, index) => (
            <motion.div
              key={book._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
              whileHover={{ y: -6 }}
              className="
                bg-white rounded-2xl shadow-md
                overflow-hidden
                hover:shadow-2xl transition
                flex flex-col
              "
            >
              {/* IMAGE */}
              <div className="h-48 sm:h-56 bg-gray-100 overflow-hidden">
                <img
                  src={book.image || "/placeholder-book.png"}
                  alt={book.title || book.name}
                  className="
                    w-full h-full object-cover
                    hover:scale-110 transition-transform duration-300
                  "
                />
              </div>

              {/* CONTENT */}
              <div className="p-4 flex flex-col flex-1">
                <h3 className="font-bold text-base sm:text-lg text-slate-800 line-clamp-1">
                  {book.title || book.name}
                </h3>

                <p className="text-sm text-slate-500 mb-3">
                  {book.author || "Unknown Author"}
                </p>

                <div className="mt-auto flex items-center justify-between">
                  <span className="text-pink-600 font-bold text-lg">
                    {book.price === 0 || book.category === "Free"
                      ? "Free"
                      : `₹${book.price}`}
                  </span>

                  {book.price > 0 && (
                    <button
                      onClick={() => addToCart(book)}
                      className="
                        text-sm px-4 py-1.5 rounded-full
                        bg-pink-500 text-white
                        hover:bg-pink-600 transition
                      "
                    >
                      Add
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Books;
