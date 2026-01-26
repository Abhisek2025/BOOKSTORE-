import mongoose from "mongoose";

const jobApplicationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    jobTitle: { type: String, required: true },
    experience: { type: String, required: true },
    skills: { type: String, required: true },
    coverLetter: { type: String, required: true },
    resume: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("JobApplication", jobApplicationSchema);
