import React from "react"
import { motion } from "framer-motion"

function About({ isDark }) {
  const stats = [
    { number: "50+", label: "Projects Built" },
    { number: "100+", label: "Problems Solved" },
    { number: "3+", label: "Years Learning" },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <motion.section 
      className="about" 
      id="about"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, margin: "-100px" }}
    >
      <motion.h2 
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        About Me
      </motion.h2>

      <motion.div 
        className="about-content"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.div className="about-text" variants={itemVariants}>
          <p>
            I'm an engineering student and aspiring Full Stack Developer based in Coimbatore. 
            With a strong foundation in computer science, I'm passionate about creating elegant 
            solutions to complex problems.
          </p>

          <p>
            My journey in web development has equipped me with expertise in building responsive, 
            scalable applications using modern technologies like React, Node.js, Express.js, 
            and PostgreSQL. I'm constantly learning and pushing myself to stay ahead of industry trends.
          </p>

          <p>
            When I'm not coding, you'll find me exploring new technologies, contributing to 
            open-source projects, or helping other developers grow.
          </p>
        </motion.div>

        <motion.div className="stats-grid" variants={containerVariants}>
          {stats.map((stat, index) => (
            <motion.div 
              key={index} 
              className="stat-card"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <h3>{stat.number}</h3>
              <p>{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div className="education" variants={itemVariants}>
          <h3>Education</h3>
          <div className="education-item">
            <h4>B.E. in Electronics & Communication  Engineering</h4>
            <p className="school">SNS, Coimbatore</p>
            <p className="year">2022 - 2026</p>
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  )
}

export default About