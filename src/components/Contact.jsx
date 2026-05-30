import React, { useState } from "react"
import { motion } from "framer-motion"

function Contact({ isDark }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const contactInfo = [
    { icon: "📧", label: "Email", value: "saranyanandakumar004@gmail.com", link: "mailto:saranyanandakumar004@gmail.com" },
    { icon: "📱", label: "Phone", value: "+91 93601 16094", link: "tel:+919360116094" },
    { icon: "📍", label: "Location", value: "Coimbatore, Tamil Nadu", link: "#" }
  ]

  const socialLinks = [
    { icon: "🔗", name: "GitHub", url: "https://github.com/saranyanece2022-spec" },
    { icon: "💼", name: "LinkedIn", url: "https://www.linkedin.com/in/saranya-n-/" },
    { icon: "🐦", name: "Twitter", url: "#" }
  ]

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    alert("Thanks for reaching out! I'll get back to you soon.")
    setFormData({ name: '', email: '', message: '' })
  }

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <motion.section 
      className="contact" 
      id="contact"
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
        Let's Connect
      </motion.h2>

      <motion.p className="contact-subtitle"
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        I'm always open to exciting opportunities and collaborations.
      </motion.p>

      <motion.div 
        className="contact-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Contact Information */}
        <motion.div className="contact-info-section" variants={itemVariants}>
          <h3>Contact Information</h3>
          <div className="contact-info-items">
            {contactInfo.map((info, index) => (
              <motion.a 
                key={index}
                href={info.link}
                className="contact-info-item"
                whileHover={{ x: 10 }}
              >
                <span className="contact-icon">{info.icon}</span>
                <div>
                  <p className="contact-label">{info.label}</p>
                  <p className="contact-value">{info.value}</p>
                </div>
              </motion.a>
            ))}
          </div>

          <h3>Follow Me</h3>
          <div className="social-links">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                title={social.name}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.form 
          className="contact-form" 
          onSubmit={handleSubmit}
          variants={itemVariants}
        >
          <h3>Send me a message</h3>
          
          <motion.div className="form-group" whileHover={{ scale: 1.02 }}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="form-input"
            />
          </motion.div>

          <motion.div className="form-group" whileHover={{ scale: 1.02 }}>
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="form-input"
            />
          </motion.div>

          <motion.div className="form-group" whileHover={{ scale: 1.02 }}>
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
              className="form-input"
            ></textarea>
          </motion.div>

          <motion.button
            type="submit"
            className="btn btn-primary submit-btn"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            Send Message
          </motion.button>
        </motion.form>
      </motion.div>
    </motion.section>
  )
}

export default Contact