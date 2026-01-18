import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ----------------------
// PROJECT DATA
// ----------------------
const projects = [
  {
    title: "AI Virtual Assistant",
    desc: "Voice-enabled AI assistant using Gemini API and speech recognition.",
    fullDesc:
      "An advanced virtual assistant that listens to user commands, interprets intent using Gemini AI, performs tasks, and responds with synthetic voice. Includes wake-word, command chaining, and error correction.",
    tech: ["React", "Node.js", "Express", "Gemini API", "Speech Recognition", "JWT"],
    features: [
      "Real-time speech recognition",
      "Conversational responses using Gemini",
      "Voice output with SSML tuning",
      "Handles navigation, calculations, notes, reminders",
    ],
    pros: ["Fast response time", "Low memory usage", "High accuracy"],
    future: ["Add multi-language voice support", "Add personal recommendations", "Add background task scheduling"],
    code: "https://github.com/aarchii793/AI-Virtual-Assistant",
    live: "https://ai-virtual-assistant-aux3.onrender.com",
  },
  {
    title: "URL Shortener (MERN + Authentication)",
    desc: "Secure short URL generator with custom slugs and analytics.",
    fullDesc:
      "A full MERN stack app allowing users to create short URLs, track clicks, protect URLs with authentication, and generate custom slugs. Includes rate limiting & analytics.",
    tech: ["React", "Node.js", "MongoDB", "Express", "JWT", "NanoID"],
    features: [
      "Short URLs with NanoID",
      "Custom slugs support",
      "Click tracking & analytics",
      "User authentication with JWT",
    ],
    pros: ["Fast", "Secure", "Scalable architecture"],
    future: ["Add QR code generator", "Admin analytics dashboard", "Developer API keys"],
    code: "https://github.com/aarchii793/URL-Shortner",
    live: "https://url-shortner-5blr.onrender.com",
  },
  {
  title: "FocusFlow – Task Management App",
  desc: "Clean & modern task manager to organize daily work efficiently.",
  fullDesc:
    "FocusFlow is a modern task management application designed with a clean and intuitive UI. Users can create and manage tasks with detailed attributes such as title, description, due date, status, and priority. The interface focuses on productivity, clarity, and smooth user experience.",
  tech: ["React.js", "Tailwind CSS"],
  features: [
    "Create tasks with title & description",
    "Set due dates and task priority",
    "Task status management (To-do / In Progress / Completed)",
    "Minimal & distraction-free UI",
    "Smooth transitions & responsive design",
  ],
  pros: [
    "Clean and modern interface",
    "Very easy to use",
    "Highly reusable UI for dashboards",
  ],
  future: [
    "User authentication",
    "Task categories & tags",
    "Drag-and-drop task reordering",
    "Cloud database integration",
  ],
  code: "https://github.com/aarchii793/FocusFlow",
  live: "https://focusflow-3gq9.onrender.com",
},

  {
    title: "Real Estate Marketplace",
    desc: "Google OAuth, Cloudinary uploads & full CRUD marketplace.",
    fullDesc:
      "A role-based marketplace for listing, renting & buying properties. Includes Cloudinary uploads, Google OAuth, wishlist & advanced filters.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Cloudinary", "Google OAuth"],
    features: [
      "Role-based authentication",
      "Wishlists",
      "Advanced property filtering",
      "Secure CRUD operations",
    ],
    pros: ["Production backend", "Responsive UI", "Secure auth"],
    future: ["3D tours", "Mortgage calculator", "Real-time bidding"],
    code: "https://github.com/aarchii793/real-estate-market-place",
    live: "https://real-estate-market-place-ftog.onrender.com",
  },
  {
    title: "AI Fitness Coach",
    desc: "AI-powered fitness & diet planning assistant.",
    fullDesc:
      "A personalized fitness & wellness app generating diet plans, workouts, recommendations & BMI tracking using AI.",
    tech: ["Next.js", "Tailwind", "MongoDB", "Gemini AI"],
    features: ["Chat-based AI", "Workout generator", "Diet planner", "User dashboard"],
    pros: ["Interactive UI", "Accurate ML predictions"],
    future: ["Smartwatch sync", "Calorie tracker", "Progress visualisation"],
    code: "https://github.com/aarchii793/fitness",
    live: "https://fitness-three-peach.vercel.app/",
  },
  {
    title: "Prescripto – Appointment App",
    desc: "Doctor appointment booking with dashboard & scheduling.",
    fullDesc:
      "Patients can search doctors, view availability, book slots, and track history. Includes admin panel for doctors.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT", "Tailwind"],
    features: [
      "Login for patients/doctors",
      "Slot booking",
      "Appointment tracking",
      "Prescription history",
    ],
    pros: ["Clean UI", "Easy flow", "Secure APIs"],
    future: ["Payments", "Video consultations", "AI suggestions"],
    code: "https://github.com/aarchii793/Prescipto",
    live: "#",
  },
  // {
  //   title: "Weather App",
  //   desc: "Real-time weather data with weekly forecast.",
  //   fullDesc:
  //     "A weather forecasting app using OpenWeather API. Shows humidity, wind, UV index, and weekly forecast.",
  //   tech: ["React", "OpenWeather API", "Tailwind"],
  //   features: ["City search", "Location auto-detect", "7-day forecast", "Weather insights"],
  //   pros: ["Fast", "Minimal UI", "Accurate API"],
  //   future: ["Alerts", "Radar view", "Air quality dashboard"],
  //   code: "#",
  //   live: "#",
  // }, 
];

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="mt-32 px-6 flex flex-col items-center">
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl font-bold text-center"
      >
        My Projects
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-slate-300 text-center mt-3 max-w-2xl"
      >
        A collection of my best work — combining clean UI, performance, and modern engineering practices.
      </motion.p>

      {/* GRID */}
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl w-full">
        {projects.map((p, idx) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ scale: 1.04, rotateX: 6, rotateY: -6 }}
            className="glass p-6 rounded-2xl cursor-pointer backdrop-blur-xl shadow-lg hover:shadow-2xl transition"
            onClick={() => setSelected(p)}
          >
            <h3 className="font-semibold text-lg">{p.title}</h3>
            <p className="mt-3 text-slate-300 text-sm">{p.desc}</p>

            {/* Tags */}
            <div className="mt-4 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span key={t} className="text-xs px-2 py-1 rounded bg-white/5 border border-white/10">
                  {t}
                </span>
              ))}
            </div>

            <p className="mt-4 text-sm underline text-blue-300">Tap to view details →</p>
          </motion.div>
        ))}
      </div>

      {/* ---------------- MODAL ---------------- */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-xl flex justify-center items-center p-6 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              className="bg-[#0d0d0d] text-white p-8 rounded-3xl max-w-xl w-full shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <h3 className="text-2xl font-bold">{selected.title}</h3>
              <p className="mt-4 text-slate-300">{selected.fullDesc}</p>

              {/* Tech */}
              <h4 className="mt-6 font-semibold">Tech Stack</h4>
              <div className="flex flex-wrap gap-2 mt-2">
                {selected.tech.map((t) => (
                  <span key={t} className="px-2 py-1 text-xs rounded bg-white/10 border border-white/10">
                    {t}
                  </span>
                ))}
              </div>

              {/* Features */}
              <h4 className="mt-5 font-semibold">Features</h4>
              <ul className="list-disc ml-6 mt-1 text-slate-300">
                {selected.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>

              {/* Pros */}
              <h4 className="mt-5 font-semibold">Pros</h4>
              <ul className="list-disc ml-6 mt-1 text-slate-300">
                {selected.pros.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>

              {/* Future */}
              <h4 className="mt-5 font-semibold">Future Scope</h4>
              <ul className="list-disc ml-6 mt-1 text-slate-300">
                {selected.future.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>

              {/* Buttons */}
              <div className="flex items-center gap-4 mt-6">
                <a href={selected.code} className="underline text-blue-400 hover:text-blue-300">
                  View Code
                </a>
                <a href={selected.live} className="underline text-green-400 hover:text-green-300">
                  Live Demo
                </a>
              </div>

              <motion.button
                onClick={() => setSelected(null)}
                className="mt-6 w-full py-3 rounded-lg bg-white/10 hover:bg-white/20 transition"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Close
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
