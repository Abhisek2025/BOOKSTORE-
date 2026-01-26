import React, { useState } from "react";
import { Link } from "react-router-dom";

const jobsData = [
  {
    id: 1,
    title: "Bookstore Manager",
    type: "Full Time",
    location: "Remote / India",
    description:
      "Oversee daily operations of the online bookstore, manage inventory, and coordinate with suppliers.",
    skills: ["Leadership", "Inventory", "Management"],
  },
  {
    id: 2,
    title: "Sales Associate",
    type: "Full Time",
    location: "Remote",
    description:
      "Handle billing, customer support, and order processing.",
    skills: ["Customer Service", "POS", "Communication"],
  },
  {
    id: 3,
    title: "Content Writer",
    type: "Part Time",
    location: "Remote",
    description:
      "Write blogs, book descriptions, and educational content.",
    skills: ["SEO", "Writing", "Research"],
  },
  {
    id: 4,
    title: "Frontend Developer",
    type: "Full Time",
    location: "Remote",
    description:
      "Build and maintain user-friendly web interfaces using React.",
    skills: ["React", "Tailwind", "JavaScript"],
  },
  {
    id: 5,
    title: "Backend Developer",
    type: "Full Time",
    location: "Remote",
    description:
      "Develop APIs, manage databases, and handle server-side logic.",
    skills: ["Node.js", "MongoDB", "Express"],
  },
  {
    id: 6,
    title: "UI/UX Designer",
    type: "Part Time",
    location: "Remote",
    description:
      "Design clean, modern, and user-centric interfaces.",
    skills: ["Figma", "UX", "Prototyping"],
  },
];

function Career() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredJobs = jobsData.filter((job) => {
    const matchTitle = job.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchType =
      filter === "All" ? true : job.type === filter;
    return matchTitle && matchType;
  });

  return (
    <div className="bg-base-200">

      {/* HERO */}
      <section className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold">
            Work With Us 🚀
          </h1>
          <p className="mt-5 max-w-2xl mx-auto opacity-90">
            Join a team that loves books, technology, and creativity.
          </p>
        </div>
      </section>

      {/* FILTERS */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <input
            type="text"
            placeholder="Search jobs..."
            className="input input-bordered w-full sm:max-w-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="select select-bordered w-full sm:max-w-xs"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Types</option>
            <option value="Full Time">Full Time</option>
            <option value="Part Time">Part Time</option>
          </select>
        </div>
      </section>

      {/* JOBS */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          Open Positions
        </h2>

        {filteredJobs.length === 0 ? (
          <p className="text-center text-gray-500">
            No jobs found.
          </p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="card bg-base-100 shadow-xl transition hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="card-body">
                  <h3 className="text-xl font-bold">{job.title}</h3>

                  <div className="flex flex-wrap gap-2 mt-2 text-sm">
                    <span className="badge badge-primary">
                      {job.type}
                    </span>
                    <span className="badge badge-outline">
                      {job.location}
                    </span>
                  </div>

                  <p className="mt-4 text-sm opacity-80">
                    {job.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {job.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="badge bg-amber-100 text-amber-800 border-none"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <Link
                    to="/#job-apply"
                    className="btn btn-primary btn-sm mt-6"
                  >
                    Apply Now →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}

export default Career;
