"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
import { slideInFromLeft } from "@/lib/motion";

export const HeroContent = () => {
  const roles = [
    "Next.js Developer",
    "Mern Stack Developer",
    "Full Stack Developer"
  ];
  
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((current: number) => (current + 1) % roles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-col md:flex-row items-center justify-center px-6 md:px-20 mt-16 md:mt-40 w-full z-[20] gap-8"
    >
      {/* Left Side - Image */}
      <motion.div
        variants={slideInFromLeft(0.6)}
        className="w-full md:w-1/2 flex justify-center items-center"
      >
        <Image
          src="/hero-bg.svg"
          alt="hero"
          height={450}
          width={450}
          draggable={false}
          className="select-none drop-shadow-lg"
        />
      </motion.div>

      {/* Right Side - Name & Role */}
      <motion.div
        variants={slideInFromLeft(0.8)}
        className="w-full md:w-1/2 flex flex-col justify-center items-center md:items-start gap-4"
      >
        <motion.div
          variants={slideInFromLeft(1)}
          className="flex flex-col items-center md:items-start gap-1"
        >
          <span className="text-gray-300 text-xl">Hi, I&apos;m</span>
          <motion.h1
            variants={slideInFromLeft(1.1)}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 whitespace-nowrap"
          >
            Ramakrishna Dondapati
          </motion.h1>
        </motion.div>
        
        {/* Rotating Roles */}
        <motion.div 
          variants={slideInFromLeft(1.1)}
          className="flex items-center gap-2 text-lg md:text-xl text-gray-300"
        >
          <span>I&apos;m a</span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-purple-500 font-semibold"
          >
            {roles[roleIndex]}
          </motion.span>
        </motion.div>
      </motion.div>

    </motion.div>
  );
};
