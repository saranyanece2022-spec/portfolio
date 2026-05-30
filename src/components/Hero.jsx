import React from "react"
import { motion } from "framer-motion"

function Hero({ isDark }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section className="hero" id="hero">
      <motion.div 
        className="hero-left"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p className="intro" variants={itemVariants}>
          Hi, I'm
        </motion.p>

        <motion.h1 variants={itemVariants}>SARANYA N</motion.h1>

        <motion.h2 variants={itemVariants}>Full Stack Developer</motion.h2>

        <motion.p className="hero-description" variants={itemVariants}>
          I craft beautiful, scalable web applications using React, Node.js, 
          Express.js, and PostgreSQL. Passionate about clean code and modern design.
        </motion.p>

        <motion.div className="hero-buttons" variants={itemVariants}>
          <motion.a
            href="#projects"
            className="btn btn-primary"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            View Projects
          </motion.a>

          <motion.a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            Download Resume
          </motion.a>
        </motion.div>

        <motion.div className="hero-socials" variants={itemVariants}>
          <motion.a
            href="https://github.com/saranyanece2022-spec"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -5 }}
            title="GitHub"
          >
            <span>GitHub</span>
          </motion.a>
          <motion.a
            href="https://www.linkedin.com/in/saranya-n-/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -5 }}
            title="LinkedIn"
          >
            <span>LinkedIn</span>
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.div 
        className="hero-right"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="hero-illustration">
          <svg viewBox="0 0 300 300" className="dev-illustration">
            <circle cx="150" cy="80" r="40" fill="url(#gradient1)" />
            <rect x="120" y="130" width="60" height="80" rx="10" fill="url(#gradient2)" />
            <rect x="100" y="160" width="20" height="50" rx="5" fill="url(#gradient3)" />
            <rect x="180" y="160" width="20" height="50" rx="5" fill="url(#gradient3)" />
            <circle cx="135" cy="160" r="3" fill="#fff" />
            <circle cx="165" cy="160" r="3" fill="#fff" />
            <defs>
              <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: '#7c3aed', stopOpacity: 1}} />
                <stop offset="100%" style={{stopColor: '#a855f7', stopOpacity: 1}} />
              </linearGradient>
              <linearGradient id="gradient2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{stopColor: '#06b6d4', stopOpacity: 1}} />
                <stop offset="100%" style={{stopColor: '#0ea5e9', stopOpacity: 1}} />
              </linearGradient>
              <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{stopColor: '#ec4899', stopOpacity: 1}} />
                <stop offset="100%" style={{stopColor: '#f43f5e', stopOpacity: 1}} />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <motion.div 
          className="tech-badge react-badge"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          ⚛️ React
        </motion.div>

        <motion.div 
          className="tech-badge node-badge"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
        >
          🟢 Node.js
        </motion.div>

        <motion.div 
          className="tech-badge postgres-badge"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        >
          🐘 PostgreSQL
        </motion.div>

        <motion.div 
          className="tech-badge express-badge"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
        >
          🚀 Express.js
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero