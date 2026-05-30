import React from "react"
import { motion } from "framer-motion"

function Footer({ isDark }) {
  const currentYear = new Date().getFullYear()

  return (
    <motion.footer 
      className="footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <motion.div className="footer-content"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="footer-section">
          <h3>Saranya N</h3>
          <p>Full Stack Developer | Tech Enthusiast | Problem Solver</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Tech Stack</h4>
          <p>React • Node.js • Express • PostgreSQL • JavaScript</p>
        </div>
      </motion.div>

      <motion.div 
        className="footer-bottom"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <p>© {currentYear} Saranya N. All rights reserved.</p>
        <p>Crafted with ❤️ using React, Framer Motion & PostgreSQL</p>
      </motion.div>
    </motion.footer>
  )
}

export default Footer