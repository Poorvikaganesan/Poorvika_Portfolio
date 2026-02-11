import React from "react"
import { motion } from "framer-motion"
import { Link } from "react-scroll"

const Hero = () => {
  return (
    <section
      id="hero"
      className="flex flex-col items-center justify-center h-screen text-center bg-gradient-to-b from-[#0a0f2c] to-[#111c44]"
    >
      {/* Profile Photo */}
      <motion.img
        src="/profile.jpeg"
        alt="Profile"
        className="w-40 h-40 md:w-48 md:h-48 rounded-full object-cover border-4 border-[#00f5ff] shadow-xl mb-6"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      />

      {/* Name */}
      <motion.h1
        className="text-5xl md:text-6xl font-bold text-white mb-3"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Hey, I'm <span className="text-[#00f5ff]">Poorvika</span>
      </motion.h1>

      {/* Tagline */}
      <motion.h2
        className="text-xl md:text-2xl font-poppins text-gray-300 mb-6 max-w-3xl"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
      >
        Turning Data into Insights, Code into Intelligence and Ideas into Scalable Web Solutions 🚀
      </motion.h2>

      {/* Button */}
      <Link to="projects" smooth={true} duration={600} offset={-80}>
        <motion.button
          className="mt-4 px-6 py-3 bg-[#00f5ff] text-black font-semibold rounded-full hover:scale-105 transition-transform duration-300"
          whileHover={{ scale: 1.1 }}
        >
          Explore My Work 🚀
        </motion.button>
      </Link>
    </section>
  )
}

export default Hero
