import React from "react";

function BookCard({ book }) {
  return (
    <div
      className="card bg-base-100 shadow-xl
                 transition-all duration-200
                 hover:scale-105 hover:shadow-2xl"
    >
      {/* IMAGE */}
      <figure className="h-56 overflow-hidden">
        <img
          src={book.image}
          alt={book.name}
          className="h-full w-full object-cover"
        />
      </figure>

      {/* CONTENT */}
      <div className="card-body">
        <h2 className="card-title flex justify-between items-center">
          {book.name}

          <div
            className={`badge ${
              book.category === "Free"
                ? "badge-success"
                : "badge-warning"
            }`}
          >
            {book.category}
          </div>
        </h2>

        <p className="text-sm opacity-70">
          {book.title}
        </p>

        <div className="card-actions justify-between items-center mt-2">
          <span
            className={`text-lg font-bold ${
              book.category === "Free"
                ? "text-green-600"
                : "text-gray-800"
            }`}
          >
            {book.price === 0 ? "Free" : `₹${book.price}`}
          </span>

          {/* ✅ READ LINK FROM BACKEND */}
          {book.category === "Free" && book.readLink ? (
            <a
              href={book.readLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              📖 Read Now
            </a>
          ) : (
            <button className="btn btn-outline btn-sm">
              Buy Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default BookCard;
