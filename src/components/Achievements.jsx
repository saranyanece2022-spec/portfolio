import React from 'react'
import { motion } from 'framer-motion'

function Achievements({ isDark }) {
  const achievements = [
    {
      icon: "🏆",
      title: "50+ Projects",
      description: "Built and deployed multiple full-stack applications"
    },
    {
      icon: "💻",
      title: "100+ Problems Solved",
      description: "Competitive programming & coding challenges"
    },
    {
      icon: "📜",
      title: "Certifications",
      description: "Courses completed in Full Stack Development"
    },
    {
      icon: "⭐",
      title: "Open Source",
      description: "Contributed to open-source projects on GitHub"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  }

  return (
    <motion.section 
      className="achievements" 
      id="achievements"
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
        Achievements & Milestones
      </motion.h2>

      <motion.div 
        className="achievements-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {achievements.map((achievement, index) => (
          <motion.div 
            key={index}
            className="achievement-card"
            variants={itemVariants}
            whileHover={{ y: -10, scale: 1.02 }}
          >
            <div className="achievement-icon">{achievement.icon}</div>
            <h3>{achievement.title}</h3>
            <p>{achievement.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  )
}

export default Achievements
