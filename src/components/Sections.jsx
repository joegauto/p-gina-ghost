import { motion } from 'framer-motion'
import './Sections.css'

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' }
  }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.5 }
  }
}

export function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="hero-text"
        >
          <motion.span variants={fadeInUp} className="hero-badge">
            👻 Available for projects
          </motion.span>
          
          <motion.h1 variants={fadeInUp} className="hero-title">
            Hola, soy <span className="gradient-text">Ghost Dev</span>
          </motion.h1>
          
          <motion.p variants={fadeInUp} className="hero-subtitle">
            Creo experiencias web 3D interactivas con un fantasma muy tierno
          </motion.p>
          
          <motion.div variants={fadeInUp} className="hero-cta">
            <motion.button 
              className="btn btn-primary"
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 212, 255, 0.5)' }}
              whileTap={{ scale: 0.95 }}
            >
              Ver proyectos
            </motion.button>
            <motion.button 
              className="btn btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contactar
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
      
      <div className="hero-ghost-container">
        {/* 3D Ghost will render here via Scene3D */}
      </div>
      
      <div className="hero-scroll-indicator">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <span>Scroll</span>
          <div className="scroll-arrow">↓</div>
        </motion.div>
      </div>
    </section>
  )
}

export function Skills() {
  const skills = [
    { icon: '🎮', title: 'WebGL & Three.js', desc: 'Escenas 3D inmersivas en el navegador' },
    { icon: '⚡', title: 'Animaciones 3D', desc: 'Movimiento fluido y tiempo real' },
    { icon: '🔗', title: 'Node.js & Real-time', desc: 'Experiencias conectadas y dinámicas' },
    { icon: '⚛️', title: 'React / Vue', desc: 'Interfaces reactivas y modernas' },
  ]

  return (
    <section className="skills" id="skills">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={staggerContainer}
        className="skills-container"
      >
        <motion.h2 variants={fadeInUp} className="section-title">
          Habilidades
        </motion.h2>
        
        <div className="skills-grid">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              variants={scaleIn}
              className="skill-card"
              whileHover={{ 
                y: -10,
                boxShadow: '0 20px 40px rgba(139, 92, 246, 0.2)'
              }}
            >
              <span className="skill-icon">{skill.icon}</span>
              <h3>{skill.title}</h3>
              <p>{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export function Projects() {
  const projects = [
    {
      title: 'Ghostfolio',
      desc: 'Portfolio 3D interactivo con Three.js',
      tags: ['WebGL', 'React', 'Three.js'],
      color: '#8b5cf6'
    },
    {
      title: 'Particle Universe',
      desc: 'Visualizador de partículas en tiempo real',
      tags: ['WebGL', 'GLSL', 'Shaders'],
      color: '#00d4ff'
    },
    {
      title: 'Neon Dreams',
      desc: 'Experiencia inmersiva con shaders custom',
      tags: ['Three.js', 'Post-processing'],
      color: '#3b82f6'
    },
  ]

  return (
    <section className="projects" id="projects">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={staggerContainer}
        className="projects-container"
      >
        <motion.h2 variants={fadeInUp} className="section-title">
          Proyectos
        </motion.h2>
        
        <div className="projects-grid">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              variants={scaleIn}
              className="project-card"
              whileHover={{ scale: 1.02 }}
              style={{ '--accent': project.color }}
            >
              <div className="project-preview">
                <div className="project-placeholder" style={{ background: `linear-gradient(135deg, ${project.color}33, transparent)` }}>
                  <span>👻</span>
                </div>
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <div className="project-tags">
                  {project.tags.map((tag, j) => (
                    <span key={j} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export function About() {
  return (
    <section className="about" id="about">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={staggerContainer}
        className="about-container"
      >
        <motion.div variants={fadeInUp} className="about-content">
          <div className="about-ghost">
            <span className="ghost-emoji">👻</span>
          </div>
          
          <div className="about-text">
            <motion.h2 variants={fadeInUp} className="section-title">
              Sobre mí
            </motion.h2>
            
            <motion.p variants={fadeInUp}>
              Desarrollador creativo especializado en experiencias 3D para la web. 
              Combino código y arte para crear interfaces que sorprenden y conectan.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="about-details">
              <span>📍 Ubicación remota</span>
              <span>🎯 Enfoque 3D & WebGL</span>
              <span>✨ Proyectos interactivos</span>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export function Contact() {
  return (
    <section className="contact" id="contact">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={staggerContainer}
        className="contact-container"
      >
        <motion.h2 variants={fadeInUp} className="contact-title">
          ¿Listo para crear algo mágico?
        </motion.h2>
        
        <motion.p variants={fadeInUp} className="contact-subtitle">
          Trabajemos juntos en tu próximo proyecto 3D
        </motion.p>
        
        <motion.button 
          variants={scaleIn}
          className="btn btn-primary btn-large"
          whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(0, 212, 255, 0.5)' }}
          whileTap={{ scale: 0.95 }}
        >
          ✉ Contactar
        </motion.button>
        
        <motion.div variants={fadeInUp} className="social-links">
          <a href="#" className="social-link">GitHub</a>
          <a href="#" className="social-link">LinkedIn</a>
          <a href="#" className="social-link">Twitter</a>
        </motion.div>
      </motion.div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <p>Hecho con 👻 y mucho cariño por Ghost Dev</p>
      <p className="footer-note">© 2024 Ghost Portfolio. Todos los derechos reservados.</p>
    </footer>
  )
}
