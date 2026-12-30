"use client";

import { assets, infoList} from "@/assets/assets";
import Image from "next/image";
import React from "react";
import { motion } from "motion/react";

const About = () => {
  return (
    <section
      id="about"
      className="w-full px-[8%] lg:px-[12%] py-24 scroll-mt-20"
    >
      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-gray-500 text-lg mb-2">Introduction</p>

        <h2 className="text-4xl md:text-5xl font-ovo text-gray-900">
          About Me
        </h2>

        <p className="text-gray-500 mt-4 max-w-xl mx-auto">
          Get to know my background, experience, and what I enjoy building.
        </p>
      </motion.div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row items-center gap-14 lg:gap-20">

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="w-64 sm:w-80 lg:w-[350px] shrink-0"
        >
          <Image
            src={assets.user_image}
            alt="Fardia Faruque"
            className="w-full rounded-3xl object-cover shadow-md"
          />
        </motion.div>

        {/* About Content */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="flex-1"
        >

          {/* Description */}
          <p className="text-gray-600 leading-8 text-[15px] md:text-base mb-8
text-justify mr-9 md:mr-20 lg:mr-30">
            I'm Fardia Faruque, a Software Engineer experienced in developing ERP solutions, backend systems, and modern web applications. My work involves building business-focused solutions using Python, Odoo, React, Next.js, and PostgreSQL.

I have worked on ERP modules, dynamic reporting systems, courier integrations, and API-driven applications, gaining hands-on experience across backend and frontend development.

Beyond software engineering, I have a strong interest in Artificial Intelligence, particularly Machine Learning, Deep Learning, and Computer Vision. I enjoy exploring intelligent technologies and understanding how they can solve real-world problems.

I'm passionate about problem-solving, continuous learning, and building practical, efficient, and scalable solutions.
          </p>

          {/* Info Cards */}
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl">

            {infoList.map(
              ({ icon, title, description }, index) => (
                <motion.li
                  key={index}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                  className="border border-gray-200 rounded-xl p-5
                  cursor-pointer hover:bg-[#f8faff]
                  hover:shadow-md transition-all duration-300"
                >
                  <Image
                    src={icon}
                    alt={title}
                    className="w-7"
                  />

                  <h3 className="my-4 font-semibold text-gray-800">
                    {title}
                  </h3>

                  <p className="text-gray-500 text-sm leading-6">
                    {description}
                  </p>
                </motion.li>
              )
            )}

          </ul>

          
        </motion.div>
      </div>
    </section>
  );
};

export default About;