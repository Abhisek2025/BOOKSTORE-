import React, { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "https://bookstore-host-l2xo.onrender.com/api/contact/send",
        form,
      );

      toast.success(res.data.message || "Message sent successfully 🚀");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-gradient-to-br from-amber-50 to-orange-100 py-16 px-4 mt-10">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-xl p-6 sm:p-10">
        {/* Header */}
        <div className="text-center mb-14">
          <h1 className="text-3xl sm:text-4xl font-bold text-amber-600 mb-4">
            Contact Our Team
          </h1>
          <p className="text-gray-600 max-w-xl mx-auto">
            Questions, feedback, or business inquiries?
            <br className="hidden sm:block" />
            We’d love to hear from you.
          </p>
        </div>

        {/* Quick Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <div className="card bg-base-100 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="card-body items-center text-center">
              <div className="text-5xl mb-3">💬</div>
              <h2 className="card-title">WhatsApp Chat</h2>
              <p className="text-sm text-gray-500 mb-4">
                Instant support, anytime.
              </p>
              <a
                href="https://wa.me/917655087808"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-warning"
              >
                Chat Now
              </a>
            </div>
          </div>

          <div className="card bg-base-100 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="card-body items-center text-center">
              <div className="text-5xl mb-3">📧</div>
              <h2 className="card-title">Email Support</h2>
              <p className="text-sm text-gray-500 mb-4">
                Our developers will respond within 24 hours.
              </p>
              <a href="abhisekkoyal334@gmail.com" className="btn btn-warning">
                Send Email
              </a>
            </div>
          </div>

          <div className="card bg-base-100 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="card-body items-center text-center">
              <div className="text-5xl mb-3">📍</div>
              <h2 className="card-title">Our Office</h2>
              <p className="text-sm text-gray-500 mb-4">Visit us anytime.</p>
              <a
                href="https://www.google.com/maps?q=Jharpada,+Bhubaneswar,+Odisha"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-warning"
              >
                View Map
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
            Send Us a Message
          </h2>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              className="input input-bordered w-full"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              className="input input-bordered w-full"
            />

            <textarea
              name="message"
              rows="4"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              className="textarea textarea-bordered w-full"
            />

            <button
              className="btn btn-warning w-full text-base"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
