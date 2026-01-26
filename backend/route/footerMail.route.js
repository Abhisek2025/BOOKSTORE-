import express from "express";
import { footerMail } from "../controllers/footerMail.controller.js";

const router = express.Router();

// ✅ TEST ROUTE
router.get("/test", (req, res) => {
  res.send("Footer API working");
});

// ✅ NODEMAILER ROUTE
router.post("/subscribe", footerMail);

export default router;
