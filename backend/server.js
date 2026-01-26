import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import bookRoute from "./route/book.route.js";
import userRoute from "./route/user.route.js";
import footerMailRoute from "./route/footerMail.route.js";
import jobRoutes from "./route/jobRoutes.js";
import contactRoutes from "./route/contact.routes.js";


dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;
const URI = process.env.MongoDBURI;

// MongoDB connection
const connectDB = async () => {
  try {
    await mongoose.connect(URI);
    console.log("✅ MongoDB Connected Successfully");
  } catch (error) {
    console.error("❌ MongoDB Connection Failed:", error.message);
    process.exit(1);
  }
};

connectDB();



// Book routes
app.use("/books", bookRoute);

// User Route
app.use("/users", userRoute);

//Contact Route
app.use("/api/contact", contactRoutes);



// Footer Email Subscribe Option hadler
app.use("/api/footer", footerMailRoute);

// Job Application Route Handler
app.use("/uploads", express.static("uploads"));
app.use("/api/job", jobRoutes);




// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
