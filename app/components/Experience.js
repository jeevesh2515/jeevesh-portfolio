'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Briefcase, Calendar } from 'lucide-react'

const Experience = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const experiences = [
    {
      title: 'AI-First Software Engineer & Data Analyst',
      company: 'Risidio',
      location: 'London, UK',
      period: 'Sept 2025 – Present',
      achievements: [
        'Designed and deployed the Creative Revenue & Rights Dashboard, delivering 100% transparency and 40% cycle-time reduction',
        'Pioneered LLM-powered executive summaries and Copilot-driven recommendations for real-time decision-making',
        'Project Lead for AI-First Academy: Rolled out LLM-based learning, managed agile team, cutting onboarding time by 35%',
        'Coordinated cross-functional teams for scalable, secure, cloud-driven solutions',
      ],
    },
    {
      title: 'Web Data Analyst and Web Developer',
      company: 'Javish Jewellery',
      location: 'Mumbai, India',
      period: 'Apr 2025 – Sept 2025',
      achievements: [
        'Automated multi-source data pipelines using Databricks and Spark, reducing manual reporting time by 50%',
        'Designed interactive Power BI and Tableau dashboards improving executive decision-making speed by 20%',
        'Leveraged generative AI for customer segmentation, resulting in 25% boost to operational efficiency',
        'Applied AI solution deployment principles to drive business insights and agile transformation',
      ],
    },
    {
      title: 'Data Science Apprentice',
      company: 'Global EduTech',
      location: 'Pune, India',
      period: 'Jun 2022 – Mar 2025',
      achievements: [
        'Engineered scalable ML and generative AI pipelines processing millions of rows, improving student engagement by 30%',
        'Built and maintained robust ETL workflows in AWS and Azure ensuring 99% uptime',
        'Integrated explainable AI techniques to drive targeted retention campaigns',
        'Developed AI-powered BI visualizations aiding strategic leadership decisions',
      ],
    },
  ]

  return (
    <section id="experience" className="py-20 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-5xl font-bold text-center mb-12 text-gradient"
        >
          Work Experience
        </motion.h2>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent transform md:-translate-x-1/2" />

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.2 }}
              className={`relative mb-12 ${i % 2 === 0 ? 'md:pr-1/2' : 'md:pl-1/2 md:ml-auto'} md:w-1/2`}
            >
              <div className="glass rounded-2xl p-6 hover:glow-border transition-all ml-8 md:ml-0">
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 top-6 w-4 h-4 bg-primary rounded-full transform md:-translate-x-1/2 -translate-x-10 border-4 border-dark" />

                <div className="flex items-start space-x-3 mb-4">
                  <Briefcase className="text-primary mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="text-2xl font-bold text-white">{exp.title}</h3>
                    <p className="text-secondary font-semibold">{exp.company}</p>
                    <p className="text-white/60 text-sm">{exp.location}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-accent mb-4">
                  <Calendar size={16} />
                  <span className="text-sm">{exp.period}</span>
                </div>

                <ul className="space-y-2">
                  {exp.achievements.map((achievement, j) => (
                    <li key={j} className="text-white/70 text-sm flex items-start">
                      <span className="text-primary mr-2 flex-shrink-0">▹</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
