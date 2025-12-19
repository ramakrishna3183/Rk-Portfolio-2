"use client";

import { motion } from "framer-motion";
import { slideInFromLeft, slideInFromRight } from "@/lib/motion";

export const About = () => {
  return (
    <section
      className="flex flex-col items-center justify-center gap-3 h-full relative overflow-hidden py-20"
      id="about-me"
    >
      <motion.div
        variants={slideInFromLeft(0.5)}
        className="flex flex-col items-center justify-center w-full gap-6"
      >
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
          About Me
        </h1>
        
        <motion.div
          variants={slideInFromRight(0.8)}
          className="w-full max-w-3xl mx-auto px-4 md:px-8"
        >
          <p className="text-lg md:text-xl text-gray-300 text-center leading-relaxed">
            I am a passionate Full Stack Developer with expertise in the MERN stack 
            (MongoDB, Express.js, React.js, Node.js) and Next.js. I specialize in 
            building modern, responsive web applications with clean code and optimal 
            performance.
          </p>
          <p className="text-lg md:text-xl text-gray-300 text-center leading-relaxed mt-4">
            My journey in web development has equipped me with strong problem-solving 
            skills and a deep understanding of both frontend and backend technologies. 
            I&apos;m constantly learning and adapting to new technologies to deliver 
            the best solutions.
          </p>
          
          <motion.div
            variants={slideInFromLeft(1)}
            className="flex justify-center mt-8"
          >
            <motion.a
              href="/your-cv.pdf" // Add your CV/Resume file path here
              download="YourName_CV.pdf"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 rounded-full bg-red-600 hover:bg-red-700 text-white font-semibold transition-colors duration-300 flex items-center space-x-2"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              <span>Download CV</span>
            </motion.a>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};
