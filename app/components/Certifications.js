'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Award, CheckCircle } from 'lucide-react'

const Certifications = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const certifications = [
    {
      name: 'Working with OpenAI API',
      issuer: 'DataCamp',
      year: '2025',
      color: 'from-primary to-secondary',
    },
    {
      name: 'Databricks Accredited Generative AI Fundamentals',
      issuer: 'Databricks',
      year: '2025',
      description: 'Deep expertise in generative AI concepts, LLMs, AI deployment, and data engineering',
      color: 'from-secondary to-accent',
    },
    {
      name: 'Microsoft Power BI: Data Modelling, Copilot & Dashboarding',
      issuer: 'Microsoft',
      year: '2025',
      color: 'from-accent to-primary',
    },
    {
      name: 'Foundations: Data, Data, Everywhere',
      issuer: 'Google',
      year: '2024',
      color: 'from-primary to-accent',
    },
    {
      name: 'Python Programming Specialization',
      issuer: 'University of Michigan',
      year: '2023',
      color: 'from-secondary to-primary',
    },
    {
      name: 'Microsoft Azure Fundamentals',
      issuer: 'Microsoft',
      year: 'In Progress - Expected 2025',
      color: 'from-accent to-secondary',
    },
  ]

  const publication = {
    title: 'M-health Healthcare on Mobile Devices',
    venue: 'International Conference on Intelligent Computing & Networking (IC-ICN-2022)',
    year: '2022',
  }

  return (
    <section id="certifications" className="py-20 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-5xl font-bold text-center mb-12 text-gradient"
        >
          Certifications & Publications
        </motion.h2>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass rounded-2xl p-6 hover:glow-border transition-all"
            >
              <div className={`bg-gradient-to-r ${cert.color} h-1 rounded-full mb-4`} />

              <div className="flex items-start space-x-3 mb-3">
                <Award className="text-primary mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">{cert.name}</h3>
                  <p className="text-secondary text-sm font-semibold">{cert.issuer}</p>
                  <p className="text-accent text-xs">{cert.year}</p>
                </div>
              </div>

              {cert.description && <p className="text-white/70 text-sm mt-3">{cert.description}</p>}

              <div className="flex items-center space-x-2 mt-4">
                <CheckCircle size={16} className="text-accent" />
                <span className="text-xs text-white/60">Verified</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Publication */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="max-w-2xl mx-auto glass rounded-2xl p-8 hover:glow-border transition-all"
        >
          <h3 className="text-2xl font-bold text-primary mb-4 flex items-center">
            <Award className="mr-3" size={28} />
            Research Publication
          </h3>
          <h4 className="text-xl text-white font-semibold mb-2">"{publication.title}"</h4>
          <p className="text-white/80 mb-1">{publication.venue}</p>
          <p className="text-accent text-sm">{publication.year}</p>
        </motion.div>
      </div>
    </section>
  )
}

export default Certifications
