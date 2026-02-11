import React from "react"
import { motion } from "framer-motion"

const skillsData = [
  {
    category: "Core Programming",
    skills: ["Python", "SQL", "HTML", "CSS", "MEAN" , "MERN" , "Typescript"],
  },
  {
    category: "Data Science & Visualization",
    skills: ["Pandas", "NumPy", "Matplotlib","Seaborn","Plotly","Power BI","Tableau"],
  },
  {
    category: "Machine Learning & AI",
    skills: ["Scikit-learn", "TensorFlow", "OpenCV","XGBoost","PyTorch","NLTK","Hugging Face Transformers"],
  },
  {
    category: "Tools & Platforms",
    skills: ["Git & GitHub", "Visual Studio Code", "Jupyter Notebook", "Firebase","Streamlit","MS Excel","Colab"],
  },
]

const Skills = () => {
  return (
    <section
      id="skills"
      className="min-h-screen bg-[#0a0f2c] py-24 px-6 flex flex-col items-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-bold text-neon mb-12 text-center"
      >
        My Tech Universe✨
      </motion.h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-10 w-full max-w-5xl">
        {skillsData.map((group, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="p-6 bg-white/10 rounded-2xl backdrop-blur-lg border border-white/20 shadow-lg hover:shadow-[0_0_25px_#00ffff] transition-all duration-300"
          >
            <h3 className="text-2xl font-semibold text-neon mb-4 text-center">
              {group.category}
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {group.skills.map((skill, i) => (
                <motion.span
                  key={i}
                  whileHover={{ scale: 1.1 }}
                  className="px-4 py-2 bg-[#101840] text-white rounded-full border border-[#00ffff]/40 text-sm md:text-base hover:bg-[#00ffff] hover:text-black transition-all"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Skills
