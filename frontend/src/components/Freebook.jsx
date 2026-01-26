import { useState, useEffect } from "react";
import axios from "axios";
import BookCard from "../components/BookCard";

function Freebook() {
  const [book, setBook] = useState([]);

  useEffect(() => {
    const getBook = async () => {
      try {
        const res = await axios.get("https://bookstore-host-l2xo.onrender.com/books");

        const freeBooks = res.data.filter(
          (item) => item.category?.toLowerCase() === "free"
        );

        setBook(freeBooks);
      } catch (error) {
        console.log("Error fetching books:", error.message);
      }
    };

    getBook();
  }, []);

  return (
    <section className="bg-gradient-to-b from-amber-50 to-white pointer-events-auto">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-20 py-16">

        {/* Header */}
        <div className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
            Free Story Books
          </h1>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Enjoy our hand-picked collection of free story books.
            <span className="text-pink-500 font-semibold">
              {" "}Read anytime, anywhere.
            </span>
          </p>
        </div>

        {/* Book Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {book.map((item) => (
            <BookCard key={item._id} book={item} />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Freebook;
