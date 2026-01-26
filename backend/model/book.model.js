import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    category: {
      type: String,
      required: true,
      enum: ["Free", "Paid"],
      default: "Free",
    },
    image: {
      type: String,
      required: true,
    },
    readLink: {
      type:String,
      required: function(){
       return this.category === "Free";
      },
    },
  },
  {
    timestamps: true, // createdAt & updatedAt
  }
);
bookSchema.index({
  title: "text",
  author: "text",
  category: "text",
  description: "text",
});

const Book = mongoose.model("Book", bookSchema);

export default Book;
