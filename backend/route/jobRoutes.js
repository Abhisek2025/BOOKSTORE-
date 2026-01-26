import express from "express";
import { applyJob, upload } from "../controllers/jobController.js";

const router = express.Router();

router.post("/apply", upload.single("resume"), applyJob);

export default router;
