import React from "react";
import { motion } from "framer-motion";

import { 
  FaJs, FaReact, FaNodeJs, FaPython, FaGitAlt, FaJava, FaHtml5, FaCss3Alt 
} from "react-icons/fa";

import { 
  SiMongodb, SiExpress, SiTailwindcss, SiRedux, SiNextdotjs, SiFirebase, SiTypescript,
  SiPostman, SiPrisma, SiOpenai, SiVercel
} from "react-icons/si";


// Categorized skill groups
const categories = [
  {
    title: "Frontend Development",
    skills: [
      { name: "HTML5", icon: <FaHtml5 size={28} className="text-orange-500" /> },
      { name: "CSS3", icon: <FaCss3Alt size={28} className="text-blue-500" /> },
      { name: "JavaScript", icon: <FaJs size={28} className="text-yellow-400" /> },
      { name: "TypeScript", icon: <SiTypescript size={28} className="text-blue-400" /> },
      { name: "React.js", icon: <FaReact size={28} className="text-blue-400" /> },
      { name: "Next.js", icon: <SiNextdotjs size={28} /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss size={28} className="text-cyan-400" /> },
      { name: "Redux Toolkit", icon: <SiRedux size={28} className="text-purple-400" /> },
    ],
  },

  {
    title: "Backend Development",
    skills: [
      { name: "Node.js", icon: <FaNodeJs size={28} className="text-green-500" /> },
      { name: "Express.js", icon: <SiExpress size={28} /> },
      { name: "MongoDB", icon: <SiMongodb size={28} className="text-green-400" /> },
      { name: "Prisma ORM", icon: <SiPrisma size={28} className="text-slate-300" /> },
      { name: "Java", icon: <FaJava size={28} className="text-white" /> },
    ],
  },

  {
    title: "AI · Cloud · Tools",
    skills: [
      { name: "Python", icon: <FaPython size={28} className="text-yellow-300" /> },
      { name: "Machine Learning", icon: <FaPython size={28} className="text-blue-300" /> },
      { name: "OpenAI / Gemini APIs", icon: <SiOpenai size={28} className="text-teal-300" /> },
      { name: "Git / GitHub", icon: <FaGitAlt size={28} className="text-orange-400" /> },
      { name: "Firebase", icon: <SiFirebase size={28} className="text-yellow-400" /> },
      { name: "Vercel", icon: <SiVercel size={28} /> },
      { name: "Postman", icon: <SiPostman size={28} className="text-orange-500" /> },
    ],
  },
];



export default function Skills() {
  return (
    <section id="skills" className="mt-24 px-2">

      {/* MAIN HEADING */}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-bold tracking-tight"
      >
        
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-slate-300 mt-2 max-w-xl"
      >
        
      </motion.p>



      {/* ======================= CATEGORY SECTIONS ======================= */}
      <div className="mt-12 flex flex-col gap-16">
        {categories.map((cat, catIndex) => (
          <div key={catIndex}>
            
            {/* CATEGORY TITLE WITH LINE ANIMATION */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-6"
            >
              <h3 className="text-xl font-semibold">{cat.title}</h3>
              <div className="h-px flex-1 bg-gradient-to-r from-primary/60 to-transparent"></div>
            </motion.div>


            {/* SKILLS GRID */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {cat.skills.map((s, idx) => (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}

                  whileHover={{
                    scale: 1.08,
                    rotateX: 6,
                    rotateY: -6,
                    boxShadow: "0 18px 40px rgba(0,0,0,0.35)",
                  }}

                  className="
                    group glass
                    p-5 rounded-2xl 
                    text-center 
                    flex flex-col items-center gap-3
                    border border-white/10
                    transition-all cursor-pointer relative overflow-hidden
                  "
                >
                  {/* Neon Glow */}
                  <div className="
                    absolute -inset-0.5 bg-gradient-to-r from-primary/40 to-primary/0
                    rounded-2xl opacity-0 group-hover:opacity-30 blur-xl transition-all
                  "></div>

                  {/* Icon container */}
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:border-primary/50 transition-all"
                  >
                    {s.icon}
                  </motion.div>

                  <span className="text-sm font-medium group-hover:text-primary transition-all">
                    {s.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
