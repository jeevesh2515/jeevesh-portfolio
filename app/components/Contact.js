'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react'

const Contact = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section id="contact" className="py-20 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-5xl font-bold text-center mb-12 text-gradient"
        >
          Get In Touch
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto glass rounded-2xl p-8 md:p-12"
        >
          <p className="text-center text-white/80 text-lg mb-8">
            I'm currently open to new opportunities in AI, Data Engineering, and Software Development. Let's connect!
          </p>

          <div className="space-y-6">
            <motion.a
              href="mailto:jeevesh2515@gmail.com"
              whileHover={{ scale: 1.05, x: 10 }}
              className="flex items-center space-x-4 p-4 glass rounded-xl hover:glow-border transition-all"
            >
              <div className="p-3 bg-gradient-to-br from-primary to-secondary rounded-lg">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-white/60 text-sm">Email</p>
                <p className="text-white font-semibold">jeevesh2515@gmail.com</p>
              </div>
            </motion.a>

            <motion.a
              href="tel:+447436357330"
              whileHover={{ scale: 1.05, x: 10 }}
              className="flex items-center space-x-4 p-4 glass rounded-xl hover:glow-border transition-all"
            >
              <div className="p-3 bg-gradient-to-br from-secondary to-accent rounded-lg">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-white/60 text-sm">Phone</p>
                <p className="text-white font-semibold">+44 7436357330</p>
              </div>
            </motion.a>

            <motion.div
              whileHover={{ scale: 1.05, x: 10 }}
              className="flex items-center space-x-4 p-4 glass rounded-xl"
            >
              <div className="p-3 bg-gradient-to-br from-accent to-primary rounded-lg">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-white/60 text-sm">Location</p>
                <p className="text-white font-semibold">London, United Kingdom</p>
              </div>
            </motion.div>
          </div>

          <div className="mt-8 pt-8 border-t border-white/10">
            <p className="text-center text-white/60 mb-4">Connect on social media</p>
            <div className="flex justify-center space-x-6">
              <motion.a
                href="https://github.com/jeevesh2515"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                className="p-4 glass rounded-full hover:glow-border transition-all"
              >
                <Github size={24} />
              </motion.a>
              <motion.a
                href="https://linkedin.com/in/jeevesh-singale07"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: -5 }}
                className="p-4 glass rounded-full hover:glow-border transition-all"
              >
                <Linkedin size={24} />
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-white/40 text-sm">
            © 2025 Jeevesh Singale. Built with Next.js, React & Tailwind CSS
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
