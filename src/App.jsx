import React from "react"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Achievements from "./components/Achievements"
import Leadership from "./components/Leadership"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

function App() {
  return (
    <div className="bg-[#0a0f2c] text-white font-poppins overflow-x-hidden scroll-smooth">

      {/* 🔹 Navigation Bar */}
      <Navbar />

      {/* 🔹 HERO SECTION */}
      <section id="home">
        <Hero />
      </section>

      {/* 🔹 ABOUT SECTION */}
      <section id="about">
        <About />
      </section>

      {/* 🔹 SKILLS SECTION */}
      <section id="skills">
        <Skills />
      </section>

      {/* 🔹 PROJECTS SECTION */}
      <section id="projects">
        <Projects />
      </section>

      {/* 🔹 ACHIEVEMENTS SECTION */}
      <section id="achievements">
        <Achievements />
      </section>

      {/* 🔹 LEADERSHIP SECTION */}
      <section id="leadership">
        <Leadership />
      </section>

      {/* 🔹 CONTACT SECTION */}
      <section id="contact">
        <Contact />
      </section>

      {/* 🔹 FOOTER */}
      <Footer />
    </div>
  )
}

export default App
