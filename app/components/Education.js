'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, Award } from 'lucide-react'

const Education = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const education = [
    {
      degree: 'Master of Science',
      field: 'Information Systems and Operations Management',
      institution: 'University of Nottingham',
      location: 'Nottingham, UK',
      period: 'Sep 2023 – Sep 2024',
      modules: [
        'Project Management',
        'Data Management and Manipulation',
        'Management Science for Decision Support',
        'Business Intelligence and Analytics',
        'Information Systems Design',
      ],
    },
    {
      degree: 'Bachelor of Engineering',
      field: 'Information Technology',
      institution: 'Mumbai University',
      location: 'Mumbai, India',
      period: 'Aug 2019 – Jun 2023',
      gpa: '9.2 GPA',
      projects: ['IIT Paper Analysis and Prediction', 'Gym Management System', 'Share Market Prediction using ML'],
    },
  ]

  return (
    <section id="education" className="py-20 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-5xl font-bold text-center mb-12 text-gradient"
        >
          Education
        </motion.h2>

        <div className="max-w-4xl mx-auto space-y-8">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.2 }}
              className="glass rounded-2xl p-8 hover:glow-border transition-all"
            >
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gradient-to-br from-primary to-secondary rounded-xl">
                  <GraduationCap size={32} />
                </div>

                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-1">{edu.degree}</h3>
                  <p className="text-xl text-secondary mb-2">{edu.field}</p>
                  <p className="text-white/80 font-semibold">{edu.institution}</p>
                  <p className="text-white/60 text-sm mb-3">
                    {edu.location} • {edu.period}
                  </p>

                  {edu.gpa && (
                    <div className="flex items-center space-x-2 mb-3">
                      <Award size={16} className="text-accent" />
                      <span className="text-accent font-semibold">{edu.gpa}</span>
                    </div>
                  )}

                  {edu.modules && (
                    <div>
                      <p className="text-white/80 font-semibold mb-2">Relevant Modules:</p>
                      <div className="flex flex-wrap gap-2">
                        {edu.modules.map((module, j) => (
                          <span
                            key={j}
                            className="px-3 py-1 bg-white/5 border border-primary/30 rounded-full text-xs text-white/70"
                          >
                            {module}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {edu.projects && (
                    <div>
                      <p className="text-white/80 font-semibold mb-2">Key Projects:</p>
                      <ul className="space-y-1">
                        {edu.projects.map((project, j) => (
                          <li key={j} className="text-white/70 text-sm flex items-start">
                            <span className="text-primary mr-2">▹</span>
                            <span>{project}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
