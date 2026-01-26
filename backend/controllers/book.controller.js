import Book from "../model/book.model.js";



// fxn fetching the Books  Controllers
export const getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.status(200).json(books);
  } catch (error) {
    console.log("Error", error);
    res.status(500).json({ message: "Internal server error" });
  }
};


// 🔍 SEARCH BOOKS CONTROLLER

export const searchBooks = async (req, res) => {
  try {
    const q = req.query.q?.trim();

    if (!q || q.length < 2) {
      return res.status(200).json({
        success: true,
        books: [],
      });
    }

    const regex = new RegExp(q, "i");

    let filter = {
      $or: [
        { name: regex },
        { title: regex },
      ],
    };

    // 🔒 NOT LOGGED IN → STRICTLY FREE ONLY
    if (!req.user) {
      filter.$and = [
        { category: { $regex: /^free$/i } } // 👈 CASE-INSENSITIVE
      ];
    }

    const books = await Book.find(filter).limit(20);

    res.status(200).json({
      success: true,
      books,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Search failed",
    });
  }
};








