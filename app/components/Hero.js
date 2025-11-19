'use client'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react'

const Hero = () => {
  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about')
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="container mx-auto px-6 z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.h1
            className="text-6xl md:text-8xl font-bold mb-6"
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{ duration: 5, repeat: Infinity }}
            style={{
              backgroundImage: 'linear-gradient(90deg, #00ffff, #ff00ff, #00ff88, #00ffff)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            JEEVESH SINGALE
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-2xl md:text-3xl text-white/80 mb-4"
          >
            AI-First Software Engineer & Data Analyst
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg md:text-xl text-white/60 mb-8 max-w-3xl mx-auto"
          >
            Transforming data into intelligent solutions with Gen AI, Machine Learning & Cloud Technologies
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex justify-center space-x-6 mb-12"
          >
            <motion.a
              href="https://github.com/jeevesh2515"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: 5 }}
              className="p-3 glass rounded-full hover:glow-border transition-all"
            >
              <Github size={24} />
            </motion.a>
            <motion.a
              href="https://linkedin.com/in/jeevesh-singale07"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: -5 }}
              className="p-3 glass rounded-full hover:glow-border transition-all"
            >
              <Linkedin size={24} />
            </motion.a>
            <motion.a
              href="mailto:jeevesh2515@gmail.com"
              whileHover={{ scale: 1.2, rotate: 5 }}
              className="p-3 glass rounded-full hover:glow-border transition-all"
            >
              <Mail size={24} />
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="flex justify-center space-x-4"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-gradient-to-r from-primary to-secondary rounded-full font-semibold hover:shadow-[0_0_30px_rgba(0,255,255,0.5)] transition-all"
            >
              Get In Touch
            </motion.a>
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 glass rounded-full font-semibold hover:glow-border transition-all"
            >
              View Work
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Clickable Animated Arrow */}
      <motion.button
        onClick={scrollToAbout}
        initial={{ opacity: 0 }}
        animate={{ 
          opacity: 1,
          y: [0, 10, 0] 
        }}
        transition={{ 
          opacity: { delay: 1.2, duration: 0.5 },
          y: { duration: 2, repeat: Infinity, ease: 'easeInOut' }
        }}
        whileHover={{ 
          scale: 1.2,
          boxShadow: '0 0 30px rgba(0,255,255,0.6)'
        }}
        whileTap={{ scale: 0.9 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 p-3 rounded-full glass hover:glow-border transition-all cursor-pointer group"
        aria-label="Scroll to About section"
      >
        <motion.div
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={32} className="text-primary group-hover:text-secondary transition-colors" />
        </motion.div>
      </motion.button>
    </section>
  )
}

export default Hero
