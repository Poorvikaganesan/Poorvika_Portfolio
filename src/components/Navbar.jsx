import React from 'react'
import { Link } from 'react-scroll'

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-[#0a0f2c]/90 backdrop-blur-md text-white shadow-md z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold text-neon">Poorvika Ganesan</h1>
        <ul className="flex flex-wrap justify-center space-x-6 text-lg">
          <li>
            <Link 
              to="home" 
              smooth={true} 
              duration={600} 
              offset={-80}
              className="cursor-pointer hover:text-[#00f5ff]"
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              to="about" 
              smooth={true} 
              duration={600} 
              offset={-80}
              className="cursor-pointer hover:text-[#00f5ff]"
            >
              About
            </Link>
          </li>
          <li>
            <Link 
              to="skills" 
              smooth={true} 
              duration={600} 
              offset={-80}
              className="cursor-pointer hover:text-[#00f5ff]"
            >
              Skills
            </Link>
          </li>
          <li>
            <Link 
              to="projects" 
              smooth={true} 
              duration={600} 
              offset={-80}
              className="cursor-pointer hover:text-[#00f5ff]"
            >
              Projects
            </Link>
          </li>
          <li>
            <Link 
              to="achievements" 
              smooth={true} 
              duration={600} 
              offset={-80}
              className="cursor-pointer hover:text-[#00f5ff]"
            >
              Achievements
            </Link>
          </li>
          <li>
            <Link 
              to="leadership" 
              smooth={true} 
              duration={600} 
              offset={-80}
              className="cursor-pointer hover:text-[#00f5ff]"
            >
              Leadership
            </Link>
          </li>
          <li>
            <Link 
              to="contact" 
              smooth={true} 
              duration={600} 
              offset={-80}
              className="cursor-pointer hover:text-[#00f5ff]"
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
