import React from "react";
import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";

export default function Education() {
  const timeline = [
    {
      year: "2021 – 2025",
      degree: "B.Tech in Computer Science (AI & ML)",
      school: "School of Information Technology, UTD RGPV",
      grade: "CGPA: 8.18",
    },
    {
      year: "2020",
      degree: "12th Grade (Science – PCM)",
      school: "Holy Family Convent Sr. Sec. School",
      board: "CBSE Board",
      grade: "Percentage: 85.8%",
    },
    {
      year: "2018",
      degree: "10th Grade",
      school: "CBSE Board",
      grade: "Percentage: 85.6%",
    },
  ];

  return (
    <section id="education" className="mt-32 px-6 relative flex flex-col items-center">
      {/* Decorative Background Blobs */}
      <div className="absolute -top-28 -left-20 w-72 h-72 bg-primary/15 blur-3xl rounded-full"></div>
      <div className="absolute top-40 -right-28 w-72 h-72 bg-accent/15 blur-3xl rounded-full"></div>

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-bold text-center"
      >
        Education
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-slate-300 text-center mt-3 max-w-2xl"
      >
        A quick walkthrough of my academic background and milestones.
      </motion.p>

      {/* Timeline Container */}
      <div className="relative max-w-4xl w-full mx-auto mt-20 pb-10">
        
        {/* Center Timeline Line */}
        <motion.div
          initial={{ height: 0 }}
          whileInView={{ height: "100%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.3, ease: "easeOut" }}
          className="absolute left-1/2 top-0 w-[4px] bg-gradient-to-b from-primary to-accent rounded-full -translate-x-1/2"
        />

        {/* Timeline Cards */}
        {timeline.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -70 : 70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`mb-20 flex px-4 ${
              idx % 2 === 0 ? "justify-start" : "justify-end"
            } relative`}
          >
            {/* Card */}
            <motion.div
              whileHover={{
                scale: 1.05,
                y: -6,
                boxShadow: "0 12px 35px rgba(0,0,0,0.25)",
              }}
              transition={{ type: "spring", stiffness: 160, damping: 12 }}
              className="glass max-w-md w-full p-7 rounded-3xl border border-white/10 backdrop-blur-xl shadow-lg relative"
            >
              {/* Dot connecting the line */}
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className={`absolute top-10 ${
                  idx % 2 === 0 ? "-right-6" : "-left-6"
                } w-6 h-6 rounded-full bg-gradient-to-br from-primary to-accent border-2 border-white shadow-xl`}
              />

              {/* Icon + Degree */}
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ rotate: [0, 8, -8, 0] }}
                  transition={{ duration: 2.4, repeat: Infinity }}
                  className="text-primary text-3xl"
                >
                  <FaGraduationCap />
                </motion.div>

                <h3 className="text-xl font-semibold leading-tight">
                  {item.degree}
                </h3>
              </div>

              {/* School */}
              <p className="text-slate-400 mt-3 text-sm">{item.school}</p>

              {/* Year */}
              <div className="mt-3">
                <span className="text-sm text-primary font-semibold tracking-wide">
                  {item.year}
                </span>
              </div>

              {/* Grade */}
              <div className="mt-1 text-slate-300 text-sm">{item.grade}</div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
