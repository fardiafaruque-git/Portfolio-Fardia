"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { experienceData } from "@/assets/assets";

const Experience = () => {
  const [showTirzok, setShowTirzok] = useState(false);
  const [showKolpolok, setShowKolpolok] = useState(false);

  return (
    <section
      id="experience"
      className="w-full px-[8%] lg:px-[12%] py-24 scroll-mt-20"
    >

      {/* Heading */}
      <div className="text-center mb-16">
        <p className="text-gray-500 text-lg mb-2">
          My Professional Journey
        </p>

        <h2 className="text-4xl md:text-5xl font-ovo text-gray-900">
          Experience
        </h2>
      </div>

      <div className="max-w-4xl mx-auto space-y-6">

        {/* ================= TIRZOK ================= */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="border border-gray-200 rounded-2xl bg-white
          shadow-sm hover:shadow-md transition-all duration-300"
        >

          <div className="p-6 md:p-8">

            <div className="flex flex-col sm:flex-row
            sm:items-start sm:justify-between gap-4">

              <div>
                <h3 className="text-2xl font-semibold text-gray-900">
                  Tirzok Private Limited
                </h3>

                <p className="text-gray-700 font-medium mt-2">
                  Junior Software Engineer
                </p>

                <p className="text-sm text-gray-500 mt-1">
                  Dhaka, Bangladesh · Full-time · On-site
                </p>
              </div>

              <span className="text-sm text-gray-600 bg-gray-100
              px-4 py-2 rounded-full w-fit whitespace-nowrap">
                Jan 2026 – Nov 2026
              </span>

            </div>

            <p className="text-gray-600 leading-7 mt-5 text-sm md:text-base">
              Worked on multiple enterprise software products,
              contributing to ERP development, backend business logic,
              reporting systems, API development, and third-party
              integrations using Python, Odoo, JavaScript, and PostgreSQL.
            </p>

            {/* View Details Button */}
            <button
              onClick={() => setShowTirzok(!showTirzok)}
              className="mt-6 flex items-center gap-2 text-blue-600
              font-medium text-sm hover:text-blue-800 transition-colors"
            >
              {showTirzok ? "Hide Details" : "View Projects & Contributions"}

              <span
                className={`text-lg transition-transform duration-300
                ${showTirzok ? "rotate-180" : ""}`}
              >
                ↓
              </span>
            </button>

          </div>

          {/* Expandable Projects */}
          <AnimatePresence>
            {showTirzok && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="overflow-hidden"
              >

                <div className="border-t border-gray-100
                bg-gray-50/70 p-6 md:p-8">

                  <h4 className="text-lg font-semibold text-gray-900 mb-6">
                    Projects & Key Contributions
                  </h4>

                  <div className="space-y-5">

                    {experienceData.map((project, index) => (
                      <motion.div
                        key={project.title}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.3,
                          delay: index * 0.08,
                        }}
                        className="bg-white border border-gray-200
                        rounded-xl p-5"
                      >

                        <p className="text-xs text-blue-600
                        font-medium mb-2">
                          {project.category}
                        </p>

                        <h5 className="text-lg font-semibold
                        text-gray-900 mb-3">
                          {project.title}
                        </h5>

                        <p className="text-gray-600 text-sm
                        leading-7 mb-4">
                          {project.description}
                        </p>

                        <h6 className="text-sm font-semibold
                        text-gray-800 mb-3">
                          Key Contributions
                        </h6>

                        <ul className="space-y-2 mb-5">
                          {project.contributions.map((item, i) => (
                            <li
                              key={i}
                              className="text-sm text-gray-600
                              flex gap-2 leading-6"
                            >
                              <span className="text-blue-500">▹</span>
                              {item}
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((tech) => (
                            <span
                              key={tech}
                              className="text-xs px-3 py-1.5
                              rounded-full bg-gray-100 text-gray-600"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                      </motion.div>
                    ))}

                  </div>

                </div>

              </motion.div>
            )}
          </AnimatePresence>

        </motion.div>


        {/* ================= KOLPOLOK ================= */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="border border-gray-200 rounded-2xl
          bg-white shadow-sm hover:shadow-md transition-all duration-300"
        >

          <div className="p-6 md:p-8">

            <div className="flex flex-col sm:flex-row
            sm:items-start sm:justify-between gap-4">

              <div>
                <h3 className="text-2xl font-semibold text-gray-900">
                  Kolpolok Limited
                </h3>

                <p className="text-gray-700 font-medium mt-2">
                  Industrial Attachment Trainee
                </p>

                <p className="text-sm text-gray-500 mt-1">
                  Dhaka, Bangladesh · On-site
                </p>
              </div>

              <span className="text-sm text-gray-600 bg-gray-100
              px-4 py-2 rounded-full w-fit whitespace-nowrap">
                Dec 2024 – Jan 2025
              </span>

            </div>

            <p className="text-gray-600 leading-7 mt-5 text-sm md:text-base">
              Gained practical frontend development experience by
              developing responsive user interfaces using React.js
              and Bootstrap.
            </p>

            <button
              onClick={() => setShowKolpolok(!showKolpolok)}
              className="mt-6 flex items-center gap-2 text-blue-600
              font-medium text-sm hover:text-blue-800 transition-colors"
            >
              {showKolpolok ? "Hide Details" : "View Details"}

              <span
                className={`text-lg transition-transform duration-300
                ${showKolpolok ? "rotate-180" : ""}`}
              >
                ↓
              </span>
            </button>

            <AnimatePresence>
              {showKolpolok && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-gray-100 mt-5 pt-5">

                    <h4 className="text-sm font-semibold text-gray-800 mb-3">
                      Key Contributions
                    </h4>

                    <ul className="space-y-2 mb-5">
                      <li className="text-sm text-gray-600 flex gap-2">
                        <span className="text-blue-500">▹</span>
                        Developed responsive frontend interfaces using React.js.
                      </li>

                      <li className="text-sm text-gray-600 flex gap-2">
                        <span className="text-blue-500">▹</span>
                        Used Bootstrap for responsive layouts and UI styling.
                      </li>
                    </ul>

                    <div className="flex gap-2">
                      {["React.js", "Bootstrap", "JavaScript"].map(
                        (tech) => (
                          <span
                            key={tech}
                            className="text-xs px-3 py-1.5
                            rounded-full bg-gray-100 text-gray-600"
                          >
                            {tech}
                          </span>
                        )
                      )}
                    </div>

                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default Experience;