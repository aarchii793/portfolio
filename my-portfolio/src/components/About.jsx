import React from "react";
import { motion } from "framer-motion";
import { FaRocket, FaLaptopCode, FaBrain } from "react-icons/fa";

export default function About() {
  return (
    <section id="about" className="mt-28 mb-20 relative">
      
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="text-3xl font-bold text-center"
      >
        About Me
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1, duration: 0.4 }}
        className="text-slate-300 text-center mt-2 max-w-2xl mx-auto"
      >
        A quick introduction to my journey, mindset, and what I love building.
      </motion.p>

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass max-w-4xl mx-auto p-10 rounded-3xl mt-12 border border-white/10 shadow-xl"
      >
        <div className="space-y-8">

          {/* Section 1 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-start gap-4"
          >
            <FaLaptopCode className="text-primary text-3xl" />
            <p className="text-slate-300 leading-relaxed text-lg">
              I'm <span className="font-semibold text-white">Aarchi Prajapati</span>, 
              a passionate <span className="text-primary font-semibold">Full Stack Developer</span> 
              and <span className="text-primary font-semibold">AI/ML Enthusiast</span>.  
              I specialize in crafting modern, intuitive, and scalable web applications  
              using MERN Stack, Next.js, and intelligent AI-driven features.
            </p>
          </motion.div>

          {/* Section 2 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-start gap-4"
          >
            <FaBrain className="text-primary text-3xl" />
            <p className="text-slate-300 leading-relaxed text-lg">
              Driven by curiosity, I love exploring how technology can automate, simplify, 
              and elevate daily experiences.  
              I work with Machine Learning, LLMs, and AI Automation to build smarter applications 
              that solve real-world problems.
            </p>
          </motion.div>

          {/* Section 3 */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-start gap-4"
          >
            <FaRocket className="text-primary text-3xl" />
            <p className="text-slate-300 leading-relaxed text-lg">
              My goal is to contribute to innovative projects, build impactful products, 
              and continuously push myself to grow in both AI engineering and full-stack development.  
              I enjoy creating clean UI/UX, performant systems, and user-centric digital experiences.
            </p>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}
