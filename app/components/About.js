'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section id="about" className="py-20 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-5xl font-bold text-center mb-12 text-gradient"
        >
          About Me
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-8 md:p-12 max-w-4xl mx-auto"
        >
          <p className="text-lg text-white/80 leading-relaxed mb-6">
            Innovative <span className="text-primary font-semibold">AI-First Software Engineer</span> and{' '}
            <span className="text-secondary font-semibold">Data Analyst</span> with 3+ years of experience delivering
            intelligent automation, analytics, and scalable cloud solutions.
          </p>

          <p className="text-lg text-white/80 leading-relaxed mb-6">
            I specialize in <span className="text-accent font-semibold">Python, Azure, Power BI, OpenAI APIs</span>, and
            data engineering. Proven leader in delivering executive dashboards, AI-powered onboarding, and automation
            projects that reduce process time by <span className="text-primary font-semibold">&gt;40%</span>.
          </p>

          <p className="text-lg text-white/80 leading-relaxed">
            <span className="text-secondary font-semibold">Databricks Generative AI Certified</span>, with hands-on
            expertise in deploying LLMs and building next-generation applications. MSc in Information Systems & Operations
            Management, recognized for translating AI advances into measurable impact generating{' '}
            <span className="text-primary font-semibold">£2.3M+</span> business value.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default About
