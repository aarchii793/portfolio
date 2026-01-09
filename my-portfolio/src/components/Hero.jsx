import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";

/* simple hook to type different roles */
function useTypeWriter(words = [], speed = 100, pause = 1500) {
  const [index, setIndex] = useState(0); // which word
  const [subIndex, setSubIndex] = useState(0); // which char
  const [blink, setBlink] = useState(true);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      // pause at end
      const t = setTimeout(() => setReverse(true), pause);
      return () => clearTimeout(t);
    }
    if (subIndex === 0 && reverse) {
      // move to next word
      const t = setTimeout(() => {
        setReverse(false);
        setIndex((i) => (i + 1) % words.length);
      }, 200);
      return () => clearTimeout(t);
    }

    const timeout = setTimeout(() => {
      setSubIndex((s) => s + (reverse ? -1 : 1));
    }, speed);
    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, words, speed, pause]);

  useEffect(() => {
    const bl = setInterval(() => setBlink(b => !b), 500);
    return () => clearInterval(bl);
  }, []);

  return `${words[index].substring(0, Math.max(0, subIndex))}${blink ? "|" : " "}`;
}

export default function Hero() {
  const typed = useTypeWriter(["Full Stack Developer", "AI / ML Student", "MERN • Python • ML"], 80, 1500);

  return (
    <section className="mt-28 relative overflow-visible">
      {/* decorative moving blob */}
      <div className="blob" aria-hidden="true" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative z-10">
        <motion.div
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <h1 className="text-4xl md:text-6xl font-extrabold h-hero-title">
            Hi, I’m <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[var(--accent)]">Aarchi</span>
            <br />
            <span className="text-xl md:text-2xl text-[var(--muted)] font-medium"> {typed}</span>
          </h1>

          <p className="mt-6 text-slate-300 max-w-xl">
            I’m a 4th-year B.Tech CSE student (AI/ML). I build responsive web apps, RESTful APIs and AI-assisted features — with a focus on clean UI and practical systems.
          </p>

          <div className="mt-6 flex items-center gap-4">
            <a href="#projects" className="px-5 py-3 rounded-lg glass hover:scale-[1.02] transition">See my work</a>
            <a href="#contact" className="px-5 py-3 rounded-lg btn-primary hover:brightness-105 transition">Hire me</a>
          </div>

          <div className="mt-6 flex items-center gap-4 text-slate-300">
            <a aria-label="github" href="https://github.com/aarchii793" className="hover:opacity-90"><FaGithub size={20} /></a>
            <a aria-label="linkedin" href="https://www.linkedin.com/in/aarchi-prajapati07/" className="hover:opacity-90"><FaLinkedin size={20} /></a>
          </div>
        </motion.div>

        <motion.div
          initial={{ x: 60, opacity: 0, scale: 0.98 }}
          animate={{ x: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex items-center justify-center relative"
        >
          <div className="w-full max-w-sm p-6 glass rounded-5xl flex items-center justify-center">
            <img src="/Aarchi.jpeg"  className="w-68 h-58 rounded-full object-cover profile-float shadow-3xl" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
