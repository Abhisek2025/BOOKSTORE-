import multer from "multer";
import JobApplication from "../model/JobApplication.js";


/* =========================
   Multer Setup
========================= */

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype === "application/pdf") {
    cb(null, true);
  } else {
    cb(new Error("Only PDF files allowed"), false);
  }
};

export const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

/* =========================
   Apply Job Controller
========================= */

export const applyJob = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      jobTitle,
      experience,
      skills,
      coverLetter,
    } = req.body;

    if (
      !name ||
      !email ||
      !phone ||
      !jobTitle ||
      !experience ||
      !skills ||
      !coverLetter
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Resume is required" });
    }

    // ✅ SAVE TO MONGODB
    const application = new JobApplication({
      name,
      email,
      phone,
      jobTitle,
      experience,
      skills,
      coverLetter,
      resume: req.file.filename, // store file name
    });

    await application.save();

    return res.status(201).json({
      message: "Application submitted successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

