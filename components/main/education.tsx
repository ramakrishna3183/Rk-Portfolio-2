"use client";

import { motion } from "framer-motion";
import { slideInFromLeft, slideInFromRight } from "@/lib/motion";

export const Education = () => {
  const educationData = [
    {
      degree: "B.E in Computer Science Engineering",
      institution: "SIMATS engineering, Chennai",
      duration: "2021 - 2025",
    },
      {
      degree: "12th Standard",
      institution: "DR. Sivanthi Aditanar Matriculation Higher Secondary School, Chennai",
      duration: "2019 - 2021",
    },
      {
      degree: "10th Standard ",
      institution: "DR. Sivanthi Aditanar Matriculation Higher Secondary School, Chennai",
      duration: "2018 - 2019",
    },
  ];

  return (
    <section
      className="flex flex-col items-center justify-center gap-3 h-full relative overflow-hidden py-20"
      id="education"
    >
      <motion.div
        variants={slideInFromLeft(0.5)}
        className="flex flex-col items-center justify-center w-full gap-6"
      >
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
          Education
        </h1>

        <div className="w-full max-w-4xl mx-auto px-4 md:px-8">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              variants={index % 2 === 0 ? slideInFromLeft(0.8) : slideInFromRight(0.8)}
              className="bg-[#0F0F1B] p-6 rounded-xl mb-6 border border-[#2A0E61]"
            >
              <h2 className="text-2xl font-bold text-purple-500 mb-2">
                {edu.degree}
              </h2>
              <div className="flex flex-col md:flex-row md:justify-between mb-4">
                <h3 className="text-xl text-gray-300">
                  {edu.institution}
                </h3>
                <span className="text-gray-400">
                  {edu.duration}
                </span>
              </div>
              
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
