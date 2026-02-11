import React from "react"
import { motion } from "framer-motion"
import { Star, Award, BookOpen, ExternalLink } from "lucide-react"

// 🔹 Hackathons
const hackathons = [
  {
    title: "Smart India Hackathon (Internal) 2025 – Winner",
    desc: "Under the theme 'Clean & Green Technology', developed CivicConnect - Crowdsourced Civic Issue Reporting System- a prototype that allows citizens to easily report civic issues (garbage, potholes, and streetlight problems)while enabling municipalities to resolve them.",
    certificate: "/certificates/sih.jpg",
  },
  {
    title: "AIGNITE’25 Hackathon Runner",
    desc: "Developed an OCR-powered Medicine Generator System that automatically reads handwritten and digital prescriptions.The system extracts text accurately, identifies medicine names, and generates a structured medicine list for users.",
    certificate: "/certificates/AIGNITE.jpeg",
  },
  {
    title: "InnovateX 2025 – Participant",
    desc: "Under the theme 'Disaster Management', developed ROCKSHIELD-a rockfall prediction dashboard that helps predict rockfall dangers using real-time data and interactive 3D maps.",
    certificate: "/certificates/INNOVATEX.jpg",
  },
  {
    title: "RAC-A-THON – Participant",
    desc: "Developed EventSphere - Event management system dashboard for Rotaract Club that helps manage multiple activities across service avenues as Community service , Professional service , Club service and Youth service.",
    certificate: "/certificates/RACATHON.jpg",
  },
  {
    title: "INNOVISION - Participant",
    desc: "Developed Crowdsourced Civic Issue Reporting system - a prototype that allows citizens to easily report civic issues like garbage, potholes, and streetlight problems",
    certificate: "/certificates/INNOVISION.jpeg",
  },
  {
    title: "Google Agentic AI Hackathon – Participant",
    desc: "Under the problem statement  ' Let AI speak to money ', submitted the idea SavEdge - AI-based financial planning assistant that helps users manage, monitor, and grow your money.",
    certificate: "/certificates/AGENTIC_AI.jpg",
  },
  {
    title: "Smart India Hackathon (Internal) 2024 – Participant",
    desc: "Active participant in Smart India Hackathon’24, working on innovative real-world solution design.",
    certificate: "/certificates/SIH_2024.jpeg",
  },
    {
    title: "CODRELATE - Hackathon Particpant ",
    desc: "Participated in Codrelate and qualified till the Data Exploration and Analysis round, demonstrating strong analytical and data-handling skills.",
    certificate: "/certificates/403_FORBIDDEN.jpeg",
  },
  {
    title: "PROMPT FORGE - Technical Event",
    desc: "Participated in Prompt Forge, applying AI-driven prompt engineering to solve technical challenges.",
    certificate: "/certificates/PROMPT_FORGE.jpeg",
  },
  {
    title: "SUSTAININNOVATE - Poster Presentation ",
    desc: "Presented a poster on “Smart Floating Eco Filters,” showcasing an AI-driven, nature-inspired solution for sustainable riverfront water purification.",
    certificate: "/certificates/SUSTAININNOVATE.jpeg",
  },
  {
    title: "INSPIRUS 7.O - Ms.INSPIRUS",
    desc: "Awarded Ms. Inspirus for demonstrating strong communication, confidence in mock interviews and group discussions",
    certificate: "/certificates/INSPIRUS.jpeg",
  },
]

// 🔹 Workshops
const workshops = [
  {
    title: "SQL MASTERY Workshop",
    desc: "Gained strong SQL skills through an intensive workshop on querying, joins, and real-world data handling.",
    certificate: "/certificates/workshop/sql_workshop.jpeg",
  },
  {
    title: "Predictive Analysis Workshop",
    desc: "Completed a Predictive Analysis workshop focused on mastering Pivot Tables for efficient data summarization and insights.",
    certificate: "/certificates/workshop/PA_workshop.jpeg",
  },
  {
    title: "Merge Mastery - Git and Github Workshop",
    desc: "Gained hands-on experience using Git & GitHub for code tracking, branching, and project collaboration.",
    certificate: "/certificates/workshop/Github_workshop.jpeg",
  },
  {
    title: "Digital Marketing with AI Workshop",
    desc: "Gained practical experience applying AI-powered tools for smarter, data-driven digital marketing.",
    certificate: "/certificates/workshop/DM_workshop.jpeg",
  },
]

// 🔹 Courses
const courses = [
  {
    title: "NPTEL - Database Management System Certification",
    desc: "Completed DataBase Management System, covering relational models, normalization, SQL, and transaction management.",
    certificate: "/certificates/courses/NPTEL.jpeg",
  },
  {
    title: "GREAT LEARNING - Python Fundamentals for beginners",
    desc: "Completed Python Fundamentals , building a strong base in coding logic and Python essentials.",
    certificate: "/certificates/courses/PYTHON.jpeg",
  },
  {
    title: "APTECH LEARNING - C Programming",
    desc: "Completed C Programming, gaining hands-on experience in writing and debugging C programs.",
    certificate: "/certificates/courses/C.jpeg",
  },
  {
    title: "GREAT LEARNING - Principles Of Management",
    desc: "Regression, classification, ML systems.",
    certificate: "/certificates/courses/POM.jpeg",
  },
  {
    title: "SIMPLI LEARN - Introduction to Digital Marketing Fundamental Course",
    desc: "Completed Principles of Management, gaining foundational knowledge of managerial roles and organizational functions.",
    certificate: "/certificates/courses/DM_Fundamentals.jpeg",
  },
  {
    title: "HUBSPOT ACADEMY - Digital Marketing",
    desc: "Completed Introduction to Digital Marketing, gaining a strong foundation in online marketing concepts.",
    certificate: "/certificates/courses/DM.jpeg",
  },
]

const Section = ({ title, items, icon }) => (
  <div className="mb-16">
    <div className="flex items-center gap-3 mb-8">
      {icon}
      <h3 className="text-3xl font-bold text-[#00f5ff]">{title}</h3>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
      {items.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          viewport={{ once: true }}
          className="bg-white/10 border border-white/20 backdrop-blur-md p-6 rounded-xl shadow-lg"
        >
          <h4 className="text-xl font-semibold text-white mb-2">{item.title}</h4>
          <p className="text-gray-300 text-sm mb-4">{item.desc}</p>

          <a
            href={item.certificate}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#00f5ff] text-black px-4 py-2 rounded-full text-sm font-semibold hover:scale-105 transition-all"
          >
            <ExternalLink size={16} />
            View Certificate
          </a>
        </motion.div>
      ))}
    </div>
  </div>
)

// ✅ Default export (REQUIRED for <Achievements /> route)
const Achievements = () => {
  return (
    <section className="min-h-screen bg-[#060b24] py-24 px-8">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-bold text-center text-[#00f5ff] mb-20"
      >
        Achievements & Certifications 🎓
      </motion.h2>

      <Section
        title="Hackathons & Events"
        items={hackathons}
        icon={<Star className="text-[#00f5ff]" size={32} />}
      />

      <Section
        title="Workshops"
        items={workshops}
        icon={<Award className="text-[#00f5ff]" size={32} />}
      />

      <Section
        title="Courses"
        items={courses}
        icon={<BookOpen className="text-[#00f5ff]" size={32} />}
      />
    </section>
  )
}

// Export default + named exports
export default Achievements
export { hackathons, workshops, courses, Section }
