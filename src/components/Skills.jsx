import React from "react"
import { motion } from "framer-motion"

function Skills({ isDark }) {
  const skillCategories = [
    {
      category: "Frontend",
      skills: ["⚛️ React", "🟨 JavaScript", "🎨 CSS3", "🌐 HTML5", "🎭 Tailwind CSS"]
    },
    {
      category: "Backend",
      skills: ["🟢 Node.js", "🚀 Express.js", "📮 RESTful APIs", "🔐 JWT Auth", "🌀 Async/Await"]
    },
    {
      category: "Database",
      skills: ["🐘 PostgreSQL", "💾 Database Design", "📊 SQL Queries", "🔑 Indexing", "📈 Optimization"]
    },
    {
      category: "Tools & Others",
      skills: ["🔧 Git & GitHub", "📋 Postman", "🐳 Docker", "🎯 VS Code", "🐍 Python"]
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <motion.section 
      className="skills" 
      id="skills"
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
        Skills & Expertise
      </motion.h2>

      <motion.div 
        className="skills-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {skillCategories.map((category, catIndex) => (
          <motion.div 
            key={catIndex}
            className="skill-category"
            variants={itemVariants}
            whileHover={{ y: -10 }}
          >
            <h3>{category.category}</h3>
            <div className="skills-list">
              {category.skills.map((skill, skillIndex) => (
                <motion.div
                  key={skillIndex}
                  className="skill-item"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  )
}

export default Skills