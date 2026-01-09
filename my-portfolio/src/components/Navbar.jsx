import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

// Icons
import { FaSun, FaMoon, FaUserAlt, FaProjectDiagram, FaGraduationCap, FaHome } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { GiSkills } from "react-icons/gi";

export default function Navbar({ theme, setTheme }) {
  

  const [activeTooltip, setActiveTooltip] = useState(null);

  const handleClick = (id) => {
    setActiveTooltip(id);
    setTimeout(() => setActiveTooltip(null), 1200);
  };

  const menuItems = [
    { id: "home", icon: <FaHome size={18} />, label: "Home", path: "/" },
    { id: "about", icon: <FaUserAlt size={18} />, label: "About", path: "/about" },
    { id: "education", icon: <FaGraduationCap size={18} />, label: "Education", path: "/education" },
    { id: "projects", icon: <FaProjectDiagram size={18} />, label: "Projects", path: "/projects" },
    { id: "skills", icon: <GiSkills size={20} />, label: "Skills", path: "/skills" },
    { id: "contact", icon: <MdEmail size={20} />, label: "Contact", path: "/contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed w-full z-40 top-6"
    >
      <div className="container mx-auto px-6">
        <div className="nav-glass flex items-center justify-between p-3 rounded-3xl shadow-md backdrop-blur-xl border border-white/10">

          {/* Left: Brand */}
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ rotate: 6, scale: 1.05 }}
              src="/Aarchi Prajapati.png" 
              className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center font-semibold text-black shadow-lg"
            >
              AP
            </motion.div>

            <div>
              <div className="text-sm font-semibold leading-4">Aarchi Prajapati</div>
              <div className="text-xs text-[var(--muted)]">Full Stack · AI/ML</div>
            </div>
          </div>

          {/* Middle Menu */}
          <div className="hidden md:flex items-center gap-6">
            {menuItems.map((item) => (
              <Link key={item.id} to={item.path}>
                <motion.button
                  className="relative group flex items-center justify-center p-2 rounded-xl text-[var(--muted)] hover:text-white/90 transition-all"
                  whileHover={{ scale: 1.15, y: -2 }}
                >
                  {item.icon}

                  {/* Hover Tooltip */}
                  <span
                    className="
                      absolute opacity-0 group-hover:opacity-100 
                      -bottom-8 left-1/2 -translate-x-1/2 
                      bg-black/80 text-white text-xs py-1 px-2 rounded-lg 
                      transition-all pointer-events-none
                    "
                  >
                    {item.label}
                  </span>
                </motion.button>
              </Link>
            ))}
          </div>

          {/* Theme Toggle + CV */}
          <div className="flex items-center gap-3">
            

            {/* <motion.a
              whileHover={{ scale: 1.05, y: -2 }}
              href="/AarchiPrajapati.pdf"
              download
              className="ml-2 px-4 py-2 rounded-lg btn-primary text-sm font-semibold shadow-md"
            >
              Download CV
            </motion.a> */}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
