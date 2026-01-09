


// import React from "react";
// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";

// const profileImage = "/Aarchi.jpeg";

// // Moving skills list
// const skills = [
//   "React",
//   "Node.js",
//   "Express",
//   "MongoDB",
//   "JavaScript",
//   "TailwindCSS",
//   "Next.js",
//   "Redux",
//   "Python",
//   "Machine Learning",
//   "AI/LLMs",
//   "Git & GitHub",
// ];

// const featuredProjects = [
//   {
//     title: "AI Virtual Assistant",
//     desc: "Voice-enabled AI assistant using Gemini API.",
//     tech: ["React", "Node", "Gemini AI"],
//     link: "/projects",
//   },
//   {
//     title: "Real Estate Marketplace",
//     desc: "Cloudinary uploads + Google OAuth + full CRUD listings.",
//     tech: ["React", "MongoDB", "Node"],
//     link: "/projects",
//   },
//   {
//     title: "Prescripto App",
//     desc: "Doctor appointment booking system built with MERN.",
//     tech: ["React", "Express", "MongoDB"],
//     link: "/projects",
//   },
// ];

// export default function Home() {
//   return (
//     <div className="min-h-screen px-6 flex flex-col items-center">

//       {/* ========================= HERO SECTION ========================= */}
//       <div className="
//         w-full max-w-6xl
//         flex flex-col-reverse md:flex-row 
//         items-center justify-center
//         mt-20 md:mt-28
//         gap-10 md:gap-16
//       ">
        
//         {/* IMAGE LEFT SIDE */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.85 }}
//           animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
//           transition={{
//             duration: 0.8,
//             y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
//           }}
//           className="flex justify-center md:justify-end w-full md:w-1/2"
//         >
//           <div className="w-64 h-64 rounded-3xl overflow-hidden border-2 border-white/20 shadow-xl bg-white/5 backdrop-blur-md">
//             <img
//               src={profileImage}
//               alt="Aarchi"
//               className="w-full h-full object-cover"
//             />
//           </div>
//         </motion.div>

//         {/* TEXT RIGHT SIDE */}
//         <motion.div
//           initial={{ opacity: 0, x: 35 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-center md:text-left max-w-xl md:w-1/2"
//         >
//           <h1 className=" flex justify-center md:justify-end text-4xl md:text-6xl font-bold leading-tight">
//             Hi, I'm <span className="text-primary">Aarchi</span> 👋
//           </h1>

//           <p className="mt-6 text-lg md:text-xl text-slate-300">
//             Full Stack Developer (MERN) · AI Engineer  
//             I build modern, intelligent & interactive applications.
//           </p>

//           <motion.a
//             href="/AarchiPrajapati.pdf"
//             download
//             className="inline-block mt-8 px-6 py-3 rounded-xl btn-primary font-semibold shadow-lg"
//             whileHover={{ scale: 1.05, y: -3 }}
//           >
//             Download CV
//           </motion.a>
//         </motion.div>
//       </div>



//       {/* ========================= SKILLS SECTION ========================= */}
//        <section className="mt-24 w-full max-w-6xl">
//         <motion.h2
//           initial={{ opacity: 0, y: 10 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           className="text-3xl font-bold"
//         >
          
//         </motion.h2>

//         {/* MOVING MARQUEE */}
//          <div className="mt-8 overflow-hidden relative">
//           <motion.div
//             initial={{ x: 0 }}
//             animate={{ x: "-100%" }}
//             transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
//             className="flex gap-6 whitespace-nowrap"
//           >
//             {skills.concat(skills).map((skill, idx) => (
//               <span
//                 key={idx}
//                 className="px-4 py-2 rounded-xl glass border border-white/10 shadow-md text-sm"
//               >
//                 {skill}
//               </span>
//             ))}
//           </motion.div>
//         </div> 
//       </section> 

      




//       {/* ========================= FEATURED PROJECTS ========================= */}
//       <section className="mt-32 w-full max-w-6xl">
//         <motion.h2
//           initial={{ opacity: 0, y: 10 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           className="text-3xl font-bold"
//         >
//           Featured Projects
//         </motion.h2>

//         <div className="mt-10 grid gap-8 md:grid-cols-3">
//           {featuredProjects.map((p, idx) => (
//             <motion.div
//               key={idx}
//               initial={{ opacity: 0, y: 12 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ delay: idx * 0.12 }}
//               whileHover={{ y: -6, scale: 1.02 }}
//               className="glass p-6 rounded-2xl border border-white/10 shadow-xl cursor-pointer"
//             >
//               <h3 className="text-xl font-semibold">{p.title}</h3>
//               <p className="text-slate-300 mt-2">{p.desc}</p>

//               <div className="mt-3 flex flex-wrap gap-2">
//                 {p.tech.map((t, i) => (
//                   <span
//                     key={i}
//                     className="text-xs px-2 py-1 rounded bg-white/5 border border-white/10"
//                   >
//                     {t}
//                   </span>
//                 ))}
//               </div>

//               <Link
//                 to={p.link}
//                 className="inline-block mt-4 text-sm underline text-primary"
//               >
//                 View details →
//               </Link>
//             </motion.div>
//           ))}
//         </div>

//         <motion.div
//           className="text-center mt-10"
//           whileHover={{ scale: 1.05, y: -3 }}
//         >
//           <Link
//             to="/projects"
//             className="px-6 py-3 rounded-xl bg-primary text-black font-semibold shadow-lg"
//           >
//             Show More Projects
//           </Link>
//         </motion.div>
//       </section>



//       {/* ========================= FOOTER ========================= */}
//       <footer className="mt-32 py-10 text-center border-t border-white/10 w-full">
//         <p className="text-slate-400 text-sm">
//           © {new Date().getFullYear()} Aarchi Prajapati — All rights reserved.
//         </p>
//       </footer>
//     </div>
//   );
// }



import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
} from "react-icons/fa";
import {
  SiMongodb,
  SiExpress,
  SiTailwindcss,
  SiNextdotjs,
  SiRedux,
} from "react-icons/si";

const profileImage = "/Aarchi.jpeg";

/* ---------------- SKILLS WITH ICONS ---------------- */
const skills = [
  { name: "React", icon: <FaReact className="text-cyan-400" /> },
  { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
  { name: "Express", icon: <SiExpress /> },
  { name: "MongoDB", icon: <SiMongodb className="text-green-400" /> },
  { name: "TailwindCSS", icon: <SiTailwindcss className="text-cyan-300" /> },
  { name: "Next.js", icon: <SiNextdotjs /> },
  { name: "Redux", icon: <SiRedux className="text-purple-400" /> },
  { name: "Python", icon: <FaPython className="text-yellow-300" /> },
  { name: "Git & GitHub", icon: <FaGitAlt className="text-orange-400" /> },
];

/* ---------------- FEATURED PROJECTS ---------------- */
const featuredProjects = [
  {
    title: "AI Virtual Assistant",
    desc: "Voice-enabled AI assistant using Gemini API.",
    tech: ["React", "Node", "Gemini AI"],
    link: "/projects",
  },
  {
    title: "Real Estate Marketplace",
    desc: "Cloudinary uploads + Google OAuth + full CRUD listings.",
    tech: ["React", "MongoDB", "Node"],
    link: "/projects",
  },
  {
    title: "Prescripto App",
    desc: "Doctor appointment booking system built with MERN.",
    tech: ["React", "Express", "MongoDB"],
    link: "/projects",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen px-6 flex flex-col items-center overflow-hidden">

      {/* ---------- BACKGROUND BLOBS ---------- */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-primary/20 blur-3xl rounded-full" />
      <div className="absolute top-40 -right-40 w-96 h-96 bg-accent/20 blur-3xl rounded-full" />

      {/* ================= HERO ================= */}
      <section className="w-full max-w-6xl mt-24 md:mt-28 flex flex-col-reverse md:flex-row items-center gap-14 relative z-10">

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
          transition={{
            duration: 0.8,
            y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          }}
          className="w-full md:w-1/2 flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/40 to-accent/40 blur-xl opacity-40" />
            <img
              src={profileImage}
              alt="Aarchi"
              className="relative w-64 h-64 object-cover rounded-3xl border border-white/20 shadow-2xl"
            />
          </div>
        </motion.div>

        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="w-full md:w-1/2 text-center md:text-left"
        >
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Hi, I’m <span className="text-primary">Aarchi</span> 👋
          </h1>

          <p className="mt-6 text-lg md:text-xl text-slate-300">
            Full Stack Developer (MERN) · AI Engineer  
            Building intelligent, scalable & beautiful applications.
          </p>

          {/* STATS */}
          <div className="mt-8 flex justify-center md:justify-start gap-8">
            {[
              { label: "Projects", value: "10+" },
              { label: "Tech Stack", value: "15+" },
              // { label: "Experience", value: "3+ yrs" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-xl font-bold text-primary">{s.value}</p>
                <p className="text-xs text-slate-400">{s.label}</p>
              </div>
            ))}
          </div>

          <motion.a
            href="/AarchiPrajapati.pdf"
            download
            whileHover={{ scale: 1.06, y: -3 }}
            whileTap={{ scale: 0.97 }}
            className="inline-block mt-10 px-7 py-3 rounded-xl btn-primary font-semibold shadow-lg"
          >
            Download CV
          </motion.a>
        </motion.div>
      </section>

      {/* ================= SKILLS ================= */}
      <section className="mt-28 w-full max-w-6xl">
        

        <div className="overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-100%"] }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="flex gap-6 whitespace-nowrap"
          >
            {[...skills, ...skills].map((s, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.1, y: -4 }}
                className="flex items-center gap-3 px-5 py-3 rounded-xl glass border border-white/10 shadow-md cursor-pointer"
              >
                <span className="text-xl">{s.icon}</span>
                <span className="text-sm font-medium">{s.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section className="mt-32 w-full max-w-6xl">
        <h2 className="text-3xl font-bold mb-10 text-center">
          Featured Projects
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {featuredProjects.map((p, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, scale: 1.03 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
              className="glass p-6 rounded-2xl border border-white/10 shadow-xl"
            >
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-slate-300 text-sm">{p.desc}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-1 rounded bg-white/5 border border-white/10"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <Link
                to={p.link}
                className="inline-block mt-4 text-sm text-primary underline"
              >
                View details →
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/projects"
            className="px-7 py-3 rounded-xl bg-primary text-black font-semibold shadow-lg"
          >
            View All Projects
          </Link>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="mt-32 py-10 text-center border-t border-white/10 w-full">
        <p className="text-slate-400 text-sm">
          © {new Date().getFullYear()} Aarchi Prajapati — Built with ❤️ & React
        </p>
      </footer>
    </div>
  );
}
