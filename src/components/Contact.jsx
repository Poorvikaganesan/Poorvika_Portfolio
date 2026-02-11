import React from "react"
import { motion } from "framer-motion"
import { Mail, Phone, MapPin, Send } from "lucide-react"

const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen bg-[#05081e] py-24 px-8 flex flex-col items-center justify-center text-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-bold text-neon mb-12"
      >
        Connect with me🌙
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-gray-300 max-w-xl mb-10"
      >
        Have a project in mind or just want to say hi?  
        Drop a message...!
      </motion.p>

      <form
        className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl shadow-lg hover:shadow-[0_0_25px_#00ffff] transition-all duration-300"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="flex flex-col gap-4 mb-4">
          <input
            type="text"
            placeholder="Your Name"
            className="bg-transparent border border-gray-500 rounded-lg px-4 py-2 text-white focus:border-neon outline-none"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="bg-transparent border border-gray-500 rounded-lg px-4 py-2 text-white focus:border-neon outline-none"
          />
          <textarea
            placeholder="Your Message..."
            rows="4"
            className="bg-transparent border border-gray-500 rounded-lg px-4 py-2 text-white focus:border-neon outline-none resize-none"
          ></textarea>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full flex items-center justify-center gap-2 bg-neon text-black font-semibold py-3 rounded-lg shadow-[0_0_15px_#00ffff] transition"
        >
          <Send size={20} />
          Send Message
        </motion.button>
      </form>

      <div className="mt-16 text-gray-400 text-sm flex flex-col items-center gap-2">
        <div className="flex items-center gap-2">
          <Mail className="text-neon" size={18} />
          <span>poorvika1706@example.com</span>
        </div>
        <div className="flex items-center gap-2">
          <Phone className="text-neon" size={18} />
          <span>+91 98650 37189</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="text-neon" size={18} />
          <span>Coimbatore, India</span>
        </div>
      </div>
    </section>
  )
}

export default Contact
