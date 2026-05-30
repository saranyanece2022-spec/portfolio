import React from 'react'
import { motion } from 'framer-motion'

function Timeline({ isDark }) {
  const timelineEvents = [
    {
      year: "2021",
      title: "Started Learning Web Development",
      description: "Began journey with HTML, CSS, and JavaScript fundamentals"
    },
    {
      year: "2022",
      title: "Frontend Development Mastery",
      description: "Deep dive into React and modern frontend practices"
    },
    {
      year: "2023",
      title: "Full Stack Development",
      description: "Learned Node.js, Express, and PostgreSQL for backend"
    },
    {
      year: "2024",
      title: "Real-World Projects",
      description: "Built and deployed production-ready applications"
    },
    {
      year: "2025",
      title: "Advanced Topics",
      description: "Exploring Docker, deployment, and system design"
    },
    {
      year: "2026",
      title: "Ready for Industry",
      description: "Prepared for professional roles and responsibilities"
    }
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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <motion.section 
      className="timeline" 
      id="timeline"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, margin: "-100px" }}
    >
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Learning Journey
      </motion.h2>

      <motion.div 
        className="timeline-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {timelineEvents.map((event, index) => (
          <motion.div 
            key={index}
            className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
          >
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <span className="timeline-year">{event.year}</span>
              <h3>{event.title}</h3>
              <p>{event.description}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  )
}

export default Timeline
