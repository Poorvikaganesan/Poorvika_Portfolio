import React from "react"
import { motion } from "framer-motion"

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex justify-center items-center px-6 py-24 bg-[#0a0f2c]"
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="w-full max-w-6xl p-16 rounded-3xl shadow-2xl bg-white/10 backdrop-blur-lg border border-white/20"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-[#00f5ff] text-center mb-10">
          About Me
        </h2>

        <p className="text-gray-300 text-lg leading-relaxed text-center max-w-4xl mx-auto">
          I’m a <span className="text-[#00f5ff] font-semibold">Decision and Computing Sciences student</span> who thrives at the crossroads of{" "}
          <span className="text-[#00f5ff] font-semibold">data</span>,{" "}
          <span className="text-[#00f5ff] font-semibold">intelligence</span>, and{" "}
          <span className="text-[#00f5ff] font-semibold">design</span>.  
          To me, technology isn’t just about coding — it’s about creating systems that think, learn, and evolve.
          I see technology the way I see the{" "}
          <span className="text-[#00f5ff] font-semibold">moon</span> — a quiet reflection of brilliance waiting to illuminate the dark.
        </p>

        <p className="text-gray-300 text-lg leading-relaxed mt-6 text-center max-w-4xl mx-auto">
          I’m driven by curiosity and inspired by patterns, intelligence, and simplicity.
          I find joy in discovering meaning within complexity — whether it’s a model that learns, a system that adapts,
          or an interface that feels effortless.  
          My vision is to build solutions that are{" "}
          <span className="text-[#00f5ff] font-semibold">smart</span>,{" "}
          <span className="text-[#00f5ff] font-semibold">scalable</span>, and{" "}
          <span className="text-[#00f5ff] font-semibold">human at their core</span>.
        </p>

        <p className="text-gray-300 text-lg leading-relaxed mt-6 text-center max-w-4xl mx-auto">
          Every project I create is more than functionality —
          it’s my way of showing how{" "}
          <span className="text-[#00f5ff] font-semibold">intelligence</span> and{" "}
          <span className="text-[#00f5ff] font-semibold">beauty</span> can coexist in the digital universe.
        </p>

        <motion.a
          href="/Poorvii_Resume.pdf"
          download="Poorvii_Resume.pdf"
          whileHover={{ scale: 1.08 }}
          className="mt-12 mx-auto block w-fit px-8 py-3 bg-[#00f5ff] text-black font-semibold rounded-full shadow-lg transition-transform duration-300"
        >
          Download Resume 📄
        </motion.a>
      </motion.div>
    </section>
  )
}

export default About
