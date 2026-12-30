"use client";

import React from "react";
import Image from "next/image";
import { assets } from "@/assets/assets";
import { motion } from "motion/react";

const Header = () => {
  return (
    <section
      id="top"
      className="w-11/12 max-w-5xl mx-auto min-h-screen
      flex flex-col items-center justify-center text-center
      pt-28 pb-16"
    >

      {/* Profile Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-6"
      >
        <Image
          src={assets.profile_img}
          alt="Fardia Faruque"
          width={160}
          height={160}
          priority
          className="rounded-full w-36 h-36 object-cover
          border-4 border-white shadow-lg"
        />
      </motion.div>

      {/* Introduction */}
      <motion.h3
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
        className="flex items-center gap-2 text-lg md:text-xl
        mb-4 font-ovo text-gray-700"
      >
        Hi, I'm Fardia Faruque
        <Image
          src={assets.hand_icon}
          alt=""
          className="w-6"
        />
      </motion.h3>

      {/* Main Heading */}
      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        viewport={{ once: true }}
        className="text-3xl sm:text-4xl lg:text-5xl
        font-ovo leading-tight max-w-4xl text-gray-900"
      >
        Software Engineer passionate about ERP, Web Development & Artificial Intelligence.
      </motion.h1>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto mt-6 text-gray-600
        text-base md:text-lg leading-8 font-ovo"
      >
        Software Engineer experienced in building ERP solutions,
        backend systems, and modern web applications. I work with
        Python, Odoo, React, Next.js, and PostgreSQL to develop
        practical solutions that solve real-world problems.
        Passionate about clean code, problem-solving, and continuous learning.
      </motion.p>

      {/* Technology Highlights */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        viewport={{ once: true }}
        className="flex flex-wrap justify-center gap-3 mt-6"
      >
        {["Python", "Odoo", "React", "Next.js", "PostgreSQL"].map(
          (tech) => (
            <span
              key={tech}
              className="px-4 py-2 text-sm rounded-full
              border border-gray-200 bg-gray-50 text-gray-700
              hover:border-blue-400 hover:text-blue-600
              transition-all duration-300"
            >
              {tech}
            </span>
          )
        )}
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.6 }}
        viewport={{ once: true }}
        className="flex flex-col sm:flex-row items-center
        gap-4 mt-9"
      >

        {/* Contact Button */}
        <a
          href="#contact"
          className="px-9 py-3 rounded-full bg-gray-900
          text-white flex items-center gap-3
          hover:bg-blue-600 transition-all duration-300
          hover:-translate-y-1"
        >
          Contact Me
          <Image
            src={assets.right_arrow_white}
            alt=""
            className="w-4"
          />
        </a>

        {/* Resume Button */}
        <a
          href="/Fardia_Faruque_Resume.pdf"
          download
          className="px-9 py-3 rounded-full border border-gray-300
          text-gray-800 flex items-center gap-3
          hover:bg-gray-100 transition-all duration-300
          hover:-translate-y-1"
        >
          Download CV
          <Image
            src={assets.download_icon}
            alt=""
            className="w-4"
          />
        </a>

      </motion.div>

    </section>
  );
};

export default Header;