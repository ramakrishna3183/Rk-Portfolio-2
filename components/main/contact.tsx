"use client";

import { motion } from "framer-motion";
import { slideInFromLeft, slideInFromRight } from "@/lib/motion";
import { useState } from "react";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // You can implement your form submission logic here
    console.log("Form submitted:", formData);
    // Reset form after submission
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <section className="flex flex-col items-center justify-center gap-3 h-full relative overflow-hidden py-20" id="contact">
      <motion.div
        variants={slideInFromLeft(0.5)}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center justify-center w-full gap-6"
      >
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
          Get In Touch
        </h1>

        <motion.div 
          variants={slideInFromRight(0.8)}
          initial="hidden"
          animate="visible"
          className="w-full max-w-3xl mx-auto px-4 md:px-8"
        >
          <div className="bg-[#0F0F1B] p-8 rounded-xl border border-[#2A0E61]">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-[#1A1A2E] border border-[#2A0E61] rounded-lg focus:outline-none focus:border-purple-500 text-gray-300"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-[#1A1A2E] border border-[#2A0E61] rounded-lg focus:outline-none focus:border-purple-500 text-gray-300"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-2 bg-[#1A1A2E] border border-[#2A0E61] rounded-lg focus:outline-none focus:border-purple-500 text-gray-300 resize-none"
                  placeholder="Your message here..."
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="w-full py-3 px-6 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold rounded-lg hover:opacity-90 transition-all"
              >
                Send Message
              </motion.button>
            </form>

            <div className="mt-8 pt-8 border-t border-[#2A0E61]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="text-center md:text-left">
                  <h3 className="text-xl font-semibold text-purple-500 mb-2">
                    Email
                  </h3>
                  <p className="text-gray-400">
                    your.email@example.com
                  </p>
                </div>
                <div className="text-center md:text-left">
                  <h3 className="text-xl font-semibold text-purple-500 mb-2">
                    Social Media
                  </h3>
                  <div className="flex justify-center md:justify-start space-x-4">
                    <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-purple-500 transition-colors">
                      GitHub
                    </a>
                    <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-purple-500 transition-colors">
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};
