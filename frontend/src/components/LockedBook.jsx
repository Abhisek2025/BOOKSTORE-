import React from 'react'

function LockedBook({ book }) {
  return (
    <div className="relative rounded-xl overflow-hidden bg-gray-100 shadow-md">
      <img
        src={book.image}
        alt={book.name}
        className="w-full h-56 object-cover blur-sm"
      />

      <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white">
        <p className="font-bold text-lg mb-3">
          Login to unlock 🔒
        </p>
      </div>
    </div>
  );
}

export default LockedBook
