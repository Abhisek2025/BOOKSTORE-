import express from "express";
import { getBooks } from "../controllers/book.controller.js";
import { searchBooks } from "../controllers/book.controller.js";
import optionalAuth from "../middleware/optionalAuth.middleware.js";


const router = express.Router();
router.get("/", getBooks);
router.get("/search",optionalAuth, searchBooks);

export default router;


