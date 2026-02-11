import React from "react"
import { motion } from "framer-motion"

const Leadership = () => {
  const roles = [
    {
      title: "Executive Director",
      org: "Women Empowerment Cell",
      duration: "2025 – 2026",
      description: [
        "Led the club’s overall operations and guided a team members",
        "Planned and managed events to improve student engagement and participation",
        "Ensured smooth coordination across departments and maintained a positive, organized workflow",
      ],
      glow: "shadow-[0_0_20px_#00ffff]",
    },
    {
      title: "Social Media Head",
      org: "403 Strats",
      duration: "2025 – 2026",
      description: [
        "Developed and executed social media strategies that increased engagement",
        "Created content and collaborated with the design team to maintain brand consistency",
        "Managed promotions and interactions to improve the club’s online visibility and reach",
      ],
      glow: "shadow-[0_0_20px_#a78bfa]",
    },
    {
  title: "Event Coordinator - ATHENA",
  org: "ROTARACT CLUB OF COIMBATORE INSTITUTE OF TECHNOLOGY",
  duration: "2025",
  description: [
    "Coordinated ATHENA, a inter-school event for students from Grade 3 to Grade 12",
    "Led and guided volunteers to ensure smooth execution and issue-free event coordination",
    "Managed scheduling, on-ground logistics, and communication to deliver a seamless event experience",
  ],
  glow: "shadow-[0_0_20px_#facc15]",
},
    {
      title: "Organizer - ETHICAL MINIFIELD ",
      org: "403 Strats",
      duration: "2025 ",
      description: [
        "Organized and led group discussion sessions for juniors on trending and real-world topics",
        "Guided participants with structured formats, feedback, and communication-building techniques",
        "Created an engaging learning environment that encouraged confidence, critical thinking, and teamwork",
      ],
      glow: "shadow-[0_0_20px_#00ffff]",
    },
    {
      title: "Event Coordinator - STONES TO MILESTONES",
      org: "ROTARACT CLUB OF COIMBATORE INSTITUTE OF TECHNOLOGY",
      duration: "2025 ",
      description: [
        "Coordinated an awareness event teaching roadside vendors the importance of reducing plastic usage",
        "Trained vendors to create eco-friendly paper bags as sustainable alternatives",
        "Contributed to positive social impact by promoting environmental responsibility within the community",
      ],
      glow: "shadow-[0_0_20px_#a78bfa]",
    },
    {
      title: "Director of Finance",
      org: "403 Strats",
      duration: "2024 - 2025",
      description: [
        "Managed club budgets, expenses, and financial planning to ensure smooth operations",
        "Maintained accurate financial records and monitored funds for events and activities",
        "Coordinated with teams to allocate resources effectively and support club initiatives",
      ],
      glow: "shadow-[0_0_20px_#facc15]",
    },
  ]

  return (
    <section
      id="leadership"
      className="min-h-screen bg-[#05081e] py-24 px-8 flex flex-col items-center text-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-bold text-neon mb-12"
      >
        Shades of Leadership🪐
      </motion.h2>

      <div className="flex flex-wrap justify-center gap-8 max-w-6xl">
        {roles.map((role, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            className={`w-[320px] bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 text-left hover:scale-105 transition-all duration-300 ${role.glow}`}
          >
            <h3 className="text-2xl font-semibold text-neon mb-2">{role.title}</h3>
            <p className="text-gray-300 font-medium">{role.org}</p>
            <p className="text-gray-400 text-sm mb-4">{role.duration}</p>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              {role.description.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Leadership
