import React, { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

function JobApplicationForm({ jobTitle = "" }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const [resumePreview, setResumePreview] = useState(null);

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();

      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("phone", data.phone);
      formData.append("jobTitle", data.jobTitle);
      formData.append("experience", data.experience);
      formData.append("skills", data.skills);
      formData.append("coverLetter", data.coverLetter);
      formData.append("resume", data.resume[0]);

      const res = await fetch("https://bookstore-host-l2xo.onrender.com/api/job/apply", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json();
        console.error("Backend error:", err);
        throw new Error("Failed");
      }

      toast.success("Application submitted successfully 🎉");
      reset();
      setResumePreview(null);
    } catch (error) {
      console.error(error);
      toast.error("Failed to submit application 😢");
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50 px-4">
      <div className="w-full max-w-3xl bg-white/90 backdrop-blur-xl shadow-2xl rounded-2xl border border-gray-100 p-8">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-4xl font-extrabold text-gray-800">
            Job Application
          </h2>
          <p className="text-gray-500 mt-2">
            Submit your details and take the next step in your career 🚀
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6">
          
          {/* Name */}
          <div>
            <input
              placeholder="Full Name"
              className="input input-bordered w-full"
              {...register("name", { required: "Name is required" })}
            />
            {errors.name && (
              <p className="text-error text-sm mt-1">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <input
              type="email"
              placeholder="Email Address"
              className="input input-bordered w-full"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Invalid email",
                },
              })}
            />
            {errors.email && (
              <p className="text-error text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <input
              type="tel"
              placeholder="Phone Number"
              className="input input-bordered w-full"
              {...register("phone", { required: "Phone is required" })}
            />
          </div>

          {/* Job Title */}
          <div>
            <input
              placeholder="Job Title"
              defaultValue={jobTitle}
              className="input input-bordered w-full"
              {...register("jobTitle", { required: true })}
            />
          </div>

          {/* Experience */}
          <div>
            <select
              className="select select-bordered w-full"
              {...register("experience", { required: true })}
            >
              <option value="">Select Experience Level</option>
              <option>Fresher</option>
              <option>1–2 Years</option>
              <option>3–5 Years</option>
              <option>5+ Years</option>
            </select>
          </div>

          {/* Skills */}
          <div>
            <input
              placeholder="Skills (e.g. React, Node, SQL)"
              className="input input-bordered w-full"
              {...register("skills", { required: true })}
            />
          </div>

          {/* Cover Letter */}
          <div>
            <textarea
              rows="4"
              placeholder="Cover Letter"
              className="textarea textarea-bordered w-full"
              {...register("coverLetter", {
                required: true,
                minLength: 20,
              })}
            ></textarea>
          </div>

          {/* Resume Upload */}
          <div className="border-2 border-dashed rounded-xl p-4 hover:border-primary transition">
            <input
              type="file"
              accept="application/pdf"
              className="file-input file-input-bordered w-full"
              {...register("resume", {
                required: true,
                onChange: (e) => {
                  const file = e.target.files[0];
                  if (file) {
                    setResumePreview(URL.createObjectURL(file));
                  }
                },
              })}
            />
            <p className="text-xs text-gray-500 mt-2">
              Upload PDF resume (max 5MB)
            </p>
          </div>

          {/* Resume Preview */}
          {resumePreview && (
            <div className="border rounded-xl overflow-hidden shadow mt-4">
              <div className="bg-gray-100 px-4 py-2 text-sm font-semibold">
                Resume Preview
              </div>
              <iframe
                src={resumePreview}
                title="Resume Preview"
                className="w-full h-96"
              ></iframe>
            </div>
          )}

          {/* Submit */}
          <button
            disabled={isSubmitting}
            className="btn btn-primary btn-lg w-full shadow-lg"
          >
            {isSubmitting ? "Submitting..." : "Submit Application"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default JobApplicationForm;
