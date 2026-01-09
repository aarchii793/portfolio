import React from "react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contact"
      className="mt-28 mb-20 flex flex-col items-center justify-center px-6"
    >
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="text-3xl font-bold text-center"
      >
        Get in Touch
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1, duration: 0.4 }}
        className="text-slate-300 text-center mt-2 max-w-xl"
      >
        I’d love to hear from you — let’s discuss opportunities, collaborations,
        or anything you want to build!
      </motion.p>

      {/* Grid */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-10 grid md:grid-cols-2 gap-8 max-w-4xl w-full"
      >
        {/* Left Info Box */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass p-8 rounded-3xl border border-white/10 shadow-xl"
        >
          <h3 className="text-xl font-semibold mb-3">Contact Details</h3>

          <p className="text-slate-300">
            Whether you have a question or just want to say hi — I’ll try my
            best to get back to you!
          </p>

          <div className="mt-6 space-y-2 text-sm">
            <p>
              <span className="font-semibold text-white">Email:</span>{" "}
              <a
                href="mailto:prajapatiaarchi15@gmail.com"
                className="text-primary underline hover:text-primary/80 transition"
              >
                prajapatiaarchi15@gmail.com
              </a>
            </p>

            <p>
              <span className="font-semibold text-white">Phone:</span> +91 91094
              93034
            </p>

            <p>
              <span className="font-semibold text-white">Location:</span> India
            </p>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass p-8 rounded-3xl border border-white/10 shadow-xl"
        >
          <label className="text-sm font-medium">Name</label>
          <input
            name="name"
            required
            placeholder="Your name"
            className="w-full mt-2 p-3 rounded-lg bg-white/5 border border-white/10 text-white focus:border-primary outline-none transition"
          />

          <label className="text-sm font-medium mt-4 block">Message</label>
          <textarea
            name="message"
            required
            placeholder="Write your message..."
            className="w-full mt-2 p-3 rounded-lg bg-white/5 border border-white/10 h-32 text-white focus:border-primary outline-none transition"
          ></textarea>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="mt-5 w-full py-3 rounded-lg bg-primary text-black font-semibold shadow-md hover:bg-primary/90 transition"
          >
            Send Message
          </motion.button>
        </motion.form>
      </motion.div>
    </section>
  );
}
