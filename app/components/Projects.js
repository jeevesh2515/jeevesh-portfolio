'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, Github } from 'lucide-react'

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const projects = [
    {
      title: 'AI-First Academy',
      period: 'Sept 2025 – Ongoing',
      description: 'Led design, implementation, and rollout of AI upskilling ecosystem using LLM modules',
      highlights: [
        'Impacted 100% of company departments',
        'Managed and mentored 4-member cross-functional team',
        'Reduced employee AI onboarding time by 35%',
      ],
      tags: ['LLMs', 'Leadership', 'Agile', 'Training'],
      color: 'from-primary to-secondary',
    },
    {
      title: 'Creative Revenue & Rights Dashboard',
      period: 'Sept 2025',
      description: 'Unified dashboard integrating real-time rights, revenue, and compliance analytics',
      highlights: [
        'Built with Next.js for optimal performance',
        'Saved >50% man-hours for finance teams',
        'Enabled instant LLM-driven executive reporting',
      ],
      tags: ['Next.js', 'LLM', 'Analytics', 'Dashboard'],
      color: 'from-secondary to-accent',
    },
    {
      title: 'AI Client Onboarding Automation',
      period: 'Aug 2025',
      description: 'Reduced onboarding SLA by 60% through AI and RPA integration',
      highlights: [
        '35% improvement in client throughput',
        '25% higher customer satisfaction',
        'Real-time documentation with AI validation',
      ],
      tags: ['AI', 'RPA', 'Automation', 'Workflow'],
      color: 'from-accent to-primary',
    },
    {
      title: 'Telecom Customer Churn Prediction',
      period: 'Jun 2024 – Sep 2024',
      description: 'Scalable ML pipeline processing 1M+ rows of telecom data',
      highlights: [
        '96% model accuracy with Random Forest & XGBoost',
        'Integrated SHAP and LIME for explainable AI',
        'Projected £2.3M annual savings',
      ],
      tags: ['ML', 'Python', 'XGBoost', 'SHAP'],
      color: 'from-primary to-accent',
    },
    {
      title: 'AI-Powered Healthcare Recommendation',
      period: 'Jan 2023 – May 2023',
      description: 'Diagnostic recommendation engine for 10,000+ patient records',
      highlights: [
        '40% improvement in patient triage efficiency',
        'Real-time insights for personalized care',
        'Scalable solution for healthcare decision-making',
      ],
      tags: ['Python', 'scikit-learn', 'Healthcare', 'AI'],
      color: 'from-secondary to-primary',
    },
  ]

  return (
    <section id="projects" className="py-20 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-5xl font-bold text-center mb-12 text-gradient"
        >
          Project Highlights
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="glass rounded-2xl p-6 hover:glow-border transition-all group"
            >
              <div className={`bg-gradient-to-r ${project.color} h-2 rounded-t-2xl -mt-6 -mx-6 mb-6`} />

              <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-accent text-sm mb-4">{project.period}</p>
              <p className="text-white/80 mb-4">{project.description}</p>

              <ul className="space-y-2 mb-4">
                {project.highlights.map((highlight, j) => (
                  <li key={j} className="text-white/70 text-sm flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, j) => (
                  <span
                    key={j}
                    className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-white/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
