// src/App.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { submitFeedbackToFirebase } from "./FeedbackService"; 



export default function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "",
    otherCategory: "",
    rating: 0,
    feedback: "",
  });
 const [showThankYou, setShowThankYou] = useState(false);
 const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRating = (value) => {
    setFormData((prev) => ({ ...prev, rating: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Prepare payload
    const feedbackData = {
      name: formData.name,
      email: formData.email,
      category: formData.category === "Other" ? formData.otherCategory : formData.category,
      rating: formData.rating,
      feedback: formData.feedback,
    };

    setIsSubmitting(true);

    try {
      const result = await submitFeedbackToFirebase(feedbackData);
      // submitFeedbackToFirebase currently returns undefined on success in your version,
      // but it logs success. We treat no-throw as success.
      console.log("✅ Feedback request finished:", result);

      // show thank-you popup only on success
      setSubmitted(true);

      // reset form
      setFormData({
        name: "",
        email: "",
        category: "",
        otherCategory: "",
        rating: 0,
        feedback: "",
      });

      // hide popup after 2.5s
      setTimeout(() => setSubmitted(false), 2500);
    } catch (err) {
      console.error("❌ Error saving feedback:", err);
      alert("Something went wrong while saving your feedback. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };


// Test button function
const testFirebase = async () => {
  const testData = {
    name: "Test User",
    email: "test@example.com",
    category: "Testing",
    rating: 5,
    feedback: "Testing Firebase connection!"
  };
  await submitFeedbackToFirebase(testData);
};


  return (
    
    <div
      className="min-h-screen bg-cover bg-center flex flex-col text-slate-800"
      style={{
        backgroundImage: "url(e6762cd3-39ba-4abc-af46-779ccc2a1c20.png)",
      }}
    >
      <div className="bg-white/80 backdrop-blur-md flex flex-col flex-1">
        {/* Navbar */}
        <nav className="flex justify-between items-center px-8 py-5 bg-white/70 backdrop-blur-md shadow-sm sticky top-0 z-50">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
            Tech2School
          </h1>
          <ul className="hidden md:flex space-x-6 text-slate-700 font-medium">
            <li className="hover:text-blue-600 cursor-pointer">Home</li>
            <li className="hover:text-blue-600 cursor-pointer">About</li>
            <li className="hover:text-blue-600 cursor-pointer">Feedback</li>
            <li className="hover:text-blue-600 cursor-pointer">Contact</li>
          </ul>
        </nav>


        {/* Hero */}
        <section className="flex flex-col items-center justify-center text-center py-16 px-4">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text mb-4"
          >
            Your Voice Helps Us Go Beyond Computer Theory
          </motion.h2>
          <p className="text-lg text-slate-700 max-w-xl mb-8">
            We’d love to hear from you! Share your experience and help us make
            Tech2School even better for learners worldwide.
          </p>
          <a href="#feedback">
            <button className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold hover:shadow-lg transition">
              Give Feedback
            </button>
          </a>
        </section>

        {/* Feedback Form */}
        <section
          id="feedback"
          className="flex flex-col items-center py-16 px-6 bg-white/70 backdrop-blur-md rounded-3xl shadow-xl mx-6 md:mx-20 lg:mx-40"
        >
          <h3 className="text-3xl font-bold text-blue-600 mb-6">Share Your Feedback</h3>

          <form onSubmit={handleSubmit} className="w-full max-w-xl bg-white p-8 rounded-2xl shadow-md">
            {/* Name */}
            <div className="mb-4">
              <label className="block text-slate-700 mb-2 font-medium">Name</label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Enter your name"
              />
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="block text-slate-700 mb-2 font-medium">Email</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Enter your email"
              />
            </div>

            {/* Category */}
            <div className="mb-4">
              <label className="block text-slate-700 mb-2 font-medium">Feedback Category</label>
              <select
                name="category"
                required
                value={formData.category}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
              >
                <option value="">Select Your School</option>
                <option value="Havillah">Havillah School</option>
                <option value="Cornerstone">Cornerstone Independent School</option>
                <option value="Rehoboth">Rehoboth Kingdom Kiddies School</option>
                <option value="Regiis">Regiis Kiddies School</option>
                <option value="Brilliant Stars">Brilliant Stars School</option>
                <option value="Other">Other School (please specify)</option>
              </select>
            </div>

            {formData.category === "Other" && (
              <div className="mb-4">
                <input
                  type="text"
                  name="otherCategory"
                  value={formData.otherCategory}
                  onChange={handleChange}
                  placeholder="Please specify"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
              </div>
            )}

            {/* Rating */}
            <div className="mb-4">
              <label className="block text-slate-700 mb-2 font-medium">Rate Your Experience</label>
              <div className="flex space-x-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    onClick={() => handleRating(star)}
                    className={`w-7 h-7 cursor-pointer transition ${formData.rating >= star ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                  />
                ))}
              </div>
            </div>

            {/* Feedback */}
            <div className="mb-4">
              <label className="block text-slate-700 mb-2 font-medium">Tell us about your experience with Tech2School</label>
              <textarea
                name="feedback"
                required
                value={formData.feedback}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="We’d love to hear your thoughts..."
                rows="4"
              />
            </div>

            <motion.button
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="w-full py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold hover:shadow-lg transition disabled:opacity-60"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit Feedback"}
            </motion.button>
          </form>

          {/* Animated Thank You Message */}
          {submitted && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 bg-black/40 flex items-center justify-center">
              <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 120 }} className="bg-white rounded-2xl p-8 text-center shadow-2xl max-w-sm mx-4">
                <motion.h4 animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="text-2xl font-bold text-blue-600 mb-3">
                  Thank You for Your Feedback! 🎉
                </motion.h4>
                <p className="text-slate-600 mb-4">
                  Your thoughts help Tech2School continue to go{" "}
                  <span className="font-semibold text-purple-600">Beyond Computer Theory</span>.
                </p>
                <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="text-4xl">
                  💻✨
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </section>

        {/* Footer */}
        <footer className="mt-auto bg-gradient-to-r from-blue-600 to-purple-600 text-white py-6 text-center">
          <p className="font-semibold">Tech2School — Beyond Computer Theory</p>
          <p className="text-sm opacity-80 mt-1">© {new Date().getFullYear()} Tech2School. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}



