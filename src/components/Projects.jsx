import React from "react"
import { motion } from "framer-motion"

const projects = [
  {
    title: "AI-Based Hospital Resource Management System",
    description:
      "Designed a smart hospital management system using algorithmic optimization (Dijkstra, Fractional Knapsack, Merge Sort, 8 Queens) to enhance patient flow and resource allocation. Built a Tkinter-based GUI with real-time dashboards for data-driven decision-making.",
    tech: ["Python", "Tkinter", "AI Algorithms"],
    link: "https://github.com/Poorvikaganesan/AI-based-Hospital-Resource-Management",
  },
  {
    title: "CIVICONNECT — Smart ML-Driven Civic Issue Reporting System",
    description:
      "Built an AI-powered civic platform that analyzes public complaints in real time using ML-based risk prediction and sentiment analysis. Integrated geospatial mapping to identify issue hotspots and created an interactive Streamlit dashboard for trends and decision-making.",
    tech: [" Python", "Streamlit", "Scikit-learn", "GeoPandas", "Folium", "Plotly"],
    link: "https://github.com/Poorvikaganesan/Crowdsourced_civicissue_reporting_system",
  },
  {
    title: "Startup Growth Prediction",
    description:
      "Built a data-driven startup funding prediction system using EDA, KMeans clustering, and PCA to identify growth segments. Developed and compared ML models (LDA, Logistic Regression, SVM, Random Forest) to classify startup success and funding potential for data-backed investment decisions.",
    tech: ["Python", "Pandas", "Scikit-learn","Seaborn","Matplotlib","PCA","KMeans"],
    link: "https://github.com/Poorvikaganesan/Startup_prediction",
    
  },
  {
    title: "Fake News Detection using NLP",
    description:
      "Built a deep-learning fake news classifier using DistilBERT with transformer-based embeddings and NLP preprocessing. Added LIME for interpretability and developed a Streamlit interface with real-time predictions, confidence scores, sentiment/readability analysis, and visual insights.",
    tech: ["Python", "PyTorch", "Transformers (DistilBERT)","LIME","NLTK","Textblob","Textstat","Seaborn","Matplotlib" ],
    link: "https://github.com/Poorvikaganesan/Fakenews_detection",
    demo: "#",
  },
]

const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen bg-[#0a0f2c] py-24 px-8 flex flex-col items-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-bold text-neon mb-12 text-center"
      >
        Intelligent Creations 🚀
      </motion.h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl w-full">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            className="relative bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-md shadow-lg hover:shadow-[0_0_25px_#00ffff] transition-all duration-300"
          >
            <h3 className="text-2xl font-semibold text-neon mb-3">
              {project.title}
            </h3>
            <p className="text-gray-300 text-sm mb-4">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-[#101840] text-white rounded-full text-xs border border-[#00ffff]/40 hover:bg-[#00ffff] hover:text-black transition"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex justify-between mt-4">
              <motion.a
                whileHover={{ scale: 1.1 }}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-neon text-black font-semibold rounded-full hover:shadow-[0_0_15px_#00ffff] transition"
              >
                View Code
              </motion.a>
              
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Projects
