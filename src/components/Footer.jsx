import React from "react"
import { motion } from "framer-motion"
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa"

const Footer = () => {
  return (
    <footer className="bg-[#05081e] text-white py-10 border-t border-white/10 relative">
      <div className="flex flex-col items-center justify-center text-center space-y-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-2xl md:text-3xl font-semibold text-neon"
        >
          “Shaping data into decisions, and dreams into code.” 🌙
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex space-x-6 text-2xl"
        >
          <a
            href="https://github.com/Poorvikaganesan"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neon transition-all duration-300"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/poorvika-ganesan-6213592ab"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neon transition-all duration-300"
          >
            <FaLinkedin />
          </a>
          <a
            href="mailto:poorvika1706@example.com"
            className="hover:text-neon transition-all duration-300"
          >
            <FaEnvelope />
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-gray-400 text-sm mt-4"
        >
          © {new Date().getFullYear()} <span className="text-neon">Poorvii</span> — The Intelligent Moon 🌗
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.2, 0.6, 0.2] }}
        transition={{ repeat: Infinity, duration: 6 }}
        className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-neon to-transparent"
      ></motion.div>
    </footer>
  )
}

export default Footer
