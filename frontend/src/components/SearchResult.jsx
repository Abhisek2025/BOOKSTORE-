import { useSearchParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { AiFillHome } from "react-icons/ai";
import { useAuth } from "../context/AuthProvider";

function SearchResults() {
  const [params] = useSearchParams();
  const query = params.get("q");
  const [books, setBooks] = useState([]);
  const { authUser } = useAuth(); // ✅ ADD THIS

  useEffect(() => {
    if (!query) return;

    const token = localStorage.getItem("token");

    axios
      .get(`https://bookstore-host-l2xo.onrender.com/books/search?q=${query}`, {
       headers: token ? { Authorization: `Bearer ${token}` } : {}

      })
      .then((res) => setBooks(res.data.books))
      .catch((err) => console.error(err));
  }, [query, authUser]); // ✅ ADD authUser here

  return (
    <div className="mt-24 px-6 max-w-screen-xl mx-auto">
      <h1 className="text-3xl font-extrabold mb-8">
        Search results for
        <span className="text-pink-500"> “{query}”</span>
      </h1>

      {books.length === 0 ? (
        <p className="text-center text-gray-500 text-lg mt-20">
          No books found ❌
        </p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {books.map((book) => (
            <div
              key={book._id}
              className="group rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="h-56 overflow-hidden bg-gray-100">
                <img
                  src={book.image || "/placeholder-book.png"}
                  alt={book.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              <div className="p-5 space-y-2">
                <h2 className="text-lg font-bold text-gray-800 line-clamp-1">
                  {book.name}
                </h2>

                <p className="text-sm text-gray-500 line-clamp-2">
                  {book.title}
                </p>

                <div className="flex items-center justify-between pt-3">
                  <span className="text-pink-600 font-semibold text-lg">
                    {book.price === 0 ? "Free" : `₹${book.price}`}
                  </span>

                  {book.category === "Free" && book.readLink ? (
                    <a
                      href={book.readLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm px-4 py-1 rounded-full bg-green-500 text-white hover:bg-green-600 transition"
                    >
                      📖 Read Now
                    </a>
                  ) : authUser ? (
                    <button className="text-sm px-4 py-1 rounded-full bg-pink-500 text-white hover:bg-pink-600 transition">
                      Buy Now
                    </button>
                  ) : (
                    <Link
                      to="/login"
                      className="text-sm px-4 py-1 rounded-full bg-gray-400 text-white"
                    >
                      🔒 Login to Buy
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Link
        to="/"
        className="fixed bottom-6 right-6 z-50 bg-pink-500 hover:bg-pink-800 text-white p-4 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95"
      >
        <AiFillHome size={26} />
      </Link>
    </div>
  );
}

export default SearchResults;
