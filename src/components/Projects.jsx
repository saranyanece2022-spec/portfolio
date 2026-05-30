import React from 'react'
import { motion } from 'framer-motion'

function Projects({ isDark }) {
  const projects = [
    {
      id: 1,
      title: "🎓 College Event Management System",
      description: "A comprehensive platform for managing college events with registration, approvals, and real-time notifications.",
      features: ["Event Management", "User Registration", "Admin Approvals", "Email Notifications", "Dashboard"],
      techStack: ["HTML", "CSS", "JavaScript", "Python", "MySQL"],
      github: "https://github.com/saranyanece2022-spec/college-event-management",
      demo: "#"
    },
    {
      id: 2,
      title: "✅ Task Manager App",
      description: "Full-stack task management application with persistent storage, real-time updates, and beautiful UI.",
      features: ["CRUD Operations", "Task Categories", "Due Dates", "Priority Levels", "Local Storage"],
      techStack: ["React", "Node.js", "Express", "PostgreSQL"],
      github: "https://github.com/saranyanece2022-spec/task-manager",
      demo: "#"
    },
    {
      id: 3,
      title: "🌍 Portfolio Website",
      description: "Modern responsive portfolio with glassmorphism design, dark mode, and smooth animations.",
      features: ["Responsive Design", "Dark Mode", "Animations", "Contact Form", "SEO Optimized"],
      techStack: ["React", "Framer Motion", "CSS3", "Vite"],
      github: "#",
      demo: "#"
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
      className="projects" 
      id="projects"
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
        Featured Projects
      </motion.h2>

      <motion.div 
        className="projects-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {projects.map((project) => (
          <motion.div 
            key={project.id}
            className="project-card"
            variants={itemVariants}
            whileHover={{ y: -10 }}
          >
            <div className="project-header">
              <h3>{project.title}</h3>
            </div>

            <p className="project-description">{project.description}</p>

            <div className="project-features">
              <h4>Key Features:</h4>
              <ul>
                {project.features.map((feature, idx) => (
                  <li key={idx}>✓ {feature}</li>
                ))}
              </ul>
            </div>

            <div className="tech-stack">
              {project.techStack.map((tech, idx) => (
                <motion.span 
                  key={idx}
                  whileHover={{ scale: 1.1 }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>

            <div className="project-links">
              <motion.a
                href={project.github}
                className="btn btn-outline"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                GitHub
              </motion.a>
              <motion.a
                href={project.demo}
                className="btn btn-outline"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Live Demo
              </motion.a>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  )
}

export default Projects