'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

const Skills = () => {
  const ref = useRef(null)
  const containerRef = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  const skills = [
    { name: 'Python', level: 95, color: '#3b82f6', category: 'Programming' },
    { name: 'Gen AI', level: 90, color: '#a855f7', category: 'AI/ML' },
    { name: 'Azure', level: 85, color: '#06b6d4', category: 'Cloud' },
    { name: 'Power BI', level: 90, color: '#f59e0b', category: 'Analytics' },
    { name: 'SQL', level: 95, color: '#10b981', category: 'Database' },
    { name: 'React', level: 80, color: '#ec4899', category: 'Web Dev' },
    { name: 'Databricks', level: 85, color: '#ef4444', category: 'Big Data' },
    { name: 'ML', level: 85, color: '#8b5cf6', category: 'AI/ML' },
  ]

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2)
        const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2)
        setMousePos({ x: x * 50, y: y * 50 })
      }
    }

    const container = containerRef.current
    if (container) {
      container.addEventListener('mousemove', handleMouseMove)
      return () => container.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <section id="skills" className="py-20 relative overflow-hidden" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-5xl md:text-6xl font-bold text-center mb-16 text-gradient"
        >
          Skills & Expertise
        </motion.h2>

        {/* MAIN CENTERED 3D LIQUID BLOB */}
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          className="relative w-full h-[600px] mb-16 rounded-3xl glass overflow-hidden flex items-center justify-center"
          style={{
            background: 'radial-gradient(circle at center, rgba(0,255,255,0.03), rgba(10,14,39,0.98))',
          }}
        >
          {/* Animated Grid Background */}
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(0,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.3) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />
          </div>

          {/* CENTERED LIQUID BLOB CONTAINER */}
          <div className="relative w-[450px] h-[450px] flex items-center justify-center">
            {/* Main Central Morphing Blob - THIS ROTATES */}
            <motion.div
              className="absolute"
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                x: mousePos.x,
                y: mousePos.y,
              }}
            >
              {/* Outer Mega Glow */}
              <motion.div
                className="absolute top-1/2 left-1/2 w-96 h-96 rounded-full blur-[100px]"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.4, 0.7, 0.4],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{
                  background: 'radial-gradient(circle, #00ffff 0%, #ff00ff 50%, #00ff88 100%)',
                  transform: 'translate(-50%, -50%)',
                }}
              />

              {/* Middle Liquid Layer - THIS ROTATES */}
              <motion.div
                className="absolute top-1/2 left-1/2 w-80 h-80 rounded-full blur-3xl"
                animate={{
                  scale: [1, 1.15, 1],
                  rotate: [0, 360],
                }}
                transition={{
                  scale: {
                    duration: 8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                  rotate: {
                    duration: 12,
                    repeat: Infinity,
                    ease: 'linear',
                  },
                }}
                style={{
                  background: 'conic-gradient(from 0deg, #00ffff, #ff00ff, #00ff88, #00ffff)',
                  transform: 'translate(-50%, -50%)',
                  opacity: 0.8,
                }}
              />

              {/* Core Morphing Blob - THIS ROTATES */}
              <motion.div
                className="relative w-72 h-72 rounded-full"
                animate={{
                  borderRadius: [
                    '60% 40% 30% 70% / 60% 30% 70% 40%',
                    '30% 60% 70% 40% / 50% 60% 30% 60%',
                    '60% 40% 30% 70% / 60% 30% 70% 40%',
                  ],
                  rotate: [0, 360],
                }}
                transition={{
                  borderRadius: {
                    duration: 8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                  rotate: {
                    duration: 20,
                    repeat: Infinity,
                    ease: 'linear',
                  },
                }}
                style={{
                  background: 'linear-gradient(135deg, #00ffffaa, #ff00ffaa, #00ff88aa)',
                  boxShadow: `
                    0 0 80px #00ffffff,
                    0 0 120px #ff00ff88,
                    inset 0 0 60px #00ffff44
                  `,
                  backdropFilter: 'blur(20px)',
                }}
              >
                {/* Inner Highlight */}
                <motion.div
                  className="absolute top-12 left-12 w-32 h-32 rounded-full blur-2xl"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.6, 0.9, 0.6],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{
                    background: 'radial-gradient(circle, rgba(255,255,255,0.8), transparent)',
                  }}
                />
              </motion.div>
            </motion.div>

            {/* Rotating Container for Skill Pills - CLOCKWISE ROTATION */}
            <motion.div
              className="absolute top-1/2 left-1/2"
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{ transform: 'translate(-50%, -50%)' }}
            >
              {skills.map((skill, i) => {
                const angle = (i / skills.length) * Math.PI * 2
                const radius = 85
                const x = Math.cos(angle) * radius
                const y = Math.sin(angle) * radius

                return (
                  <motion.div
                    key={skill.name}
                    className="absolute group cursor-pointer"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{
                      scale: 1,
                      opacity: 1,
                      x: x,
                      y: y,
                      rotate: -360, // COUNTER-ROTATE to keep text upright
                    }}
                    transition={{
                      scale: { delay: i * 0.1, duration: 0.6, type: 'spring' },
                      opacity: { delay: i * 0.1, duration: 0.4 },
                      rotate: { duration: 30, repeat: Infinity, ease: 'linear' },
                    }}
                    whileHover={{
                      scale: 1.3,
                      zIndex: 50,
                    }}
                    style={{
                      left: 0,
                      top: 0,
                    }}
                  >
                    {/* Skill Pill Glow */}
                    <motion.div
                      className="absolute top-1/2 left-1/2 rounded-full blur-xl"
                      animate={{
                        scale: [1, 1.4, 1],
                        opacity: [0.5, 0.8, 0.5],
                      }}
                      transition={{
                        duration: 3 + i * 0.2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      style={{
                        background: skill.color,
                        width: '60px',
                        height: '60px',
                        transform: 'translate(-50%, -50%)',
                      }}
                    />

                    {/* Skill Pill - TEXT STAYS UPRIGHT */}
                    <motion.div
                      className="relative w-14 h-14 rounded-full flex items-center justify-center backdrop-blur-md"
                      animate={{
                        y: [0, -5, 0],
                      }}
                      transition={{
                        duration: 2 + i * 0.3,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      style={{
                        background: `linear-gradient(135deg, ${skill.color}ee, ${skill.color}66)`,
                        boxShadow: `0 0 20px ${skill.color}aa, inset 0 0 15px ${skill.color}44`,
                        border: `2px solid ${skill.color}aa`,
                        transform: 'translate(-50%, -50%)',
                      }}
                    >
                      {/* TEXT - ALWAYS UPRIGHT */}
                      <span className="text-white font-bold text-[10px] text-center leading-tight">
                        {skill.name}
                      </span>

                      {/* Enhanced Tooltip */}
                      <motion.div
                        className="absolute top-full mt-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 pointer-events-none z-50 whitespace-nowrap"
                        initial={{ y: -5 }}
                        whileHover={{ y: 0 }}
                      >
                        <div
                          className="px-4 py-2 rounded-xl backdrop-blur-xl border-2"
                          style={{
                            background: 'rgba(10, 14, 39, 0.95)',
                            borderColor: skill.color,
                            boxShadow: `0 0 20px ${skill.color}88`,
                          }}
                        >
                          <p className="text-white font-bold text-sm">{skill.name}</p>
                          <p className="text-white/60 text-xs mb-1">{skill.category}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <div className="w-16 h-1.5 bg-white/20 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full rounded-full"
                                initial={{ width: 0 }}
                                whileInView={{ width: `${skill.level}%` }}
                                style={{
                                  background: skill.color,
                                  boxShadow: `0 0 8px ${skill.color}`,
                                }}
                              />
                            </div>
                            <span className="text-xs text-white/80 font-semibold">{skill.level}%</span>
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>

                    {/* Orbiting Particle */}
                    <motion.div
                      className="absolute top-0 left-0 w-1.5 h-1.5 rounded-full"
                      animate={{
                        rotate: 360,
                      }}
                      transition={{
                        duration: 4 + i,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                      style={{
                        background: skill.color,
                        boxShadow: `0 0 6px ${skill.color}`,
                        transformOrigin: '30px 30px',
                      }}
                    />
                  </motion.div>
                )
              })}
            </motion.div>

            {/* Orbiting Rings */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute top-1/2 left-1/2 rounded-full border"
                animate={{
                  rotate: i % 2 === 0 ? 360 : -360,
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  rotate: {
                    duration: 20 + i * 5,
                    repeat: Infinity,
                    ease: 'linear',
                  },
                  scale: {
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                }}
                style={{
                  width: `${350 + i * 40}px`,
                  height: `${350 + i * 40}px`,
                  borderColor: `rgba(0, 255, 255, ${0.1 - i * 0.02})`,
                  borderWidth: '1px',
                  transform: 'translate(-50%, -50%)',
                }}
              />
            ))}
          </div>

          {/* Center Title Overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1 }}
              className="text-center px-4 mt-[500px]"
            >
              <motion.h3
                className="text-4xl md:text-5xl font-bold mb-3 drop-shadow-2xl"
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                style={{
                  backgroundImage: 'linear-gradient(90deg, #00ffff, #ff00ff, #00ff88, #00ffff)',
                  backgroundSize: '200% auto',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Interactive Skills Sphere
              </motion.h3>
              <motion.p
                className="text-lg text-white/70 drop-shadow-lg"
                animate={{
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ✨ Move your cursor to see the magic! ✨
              </motion.p>
            </motion.div>
          </div>
        </motion.div>

        {/* COMPLETE Skills Grid - ALL 8 SKILLS */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {skills.map((skill, i) => (
            <motion.div
              key={`card-${skill.name}`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.2 + i * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass rounded-xl p-6 hover:glow-border transition-all"
            >
              <div className="flex justify-between items-center mb-3">
                <h4 className="text-xl font-semibold text-white">{skill.name}</h4>
                <span
                  className="text-sm font-bold px-2 py-1 rounded-full"
                  style={{
                    color: skill.color,
                    background: `${skill.color}22`,
                    border: `1px solid ${skill.color}44`,
                  }}
                >
                  {skill.level}%
                </span>
              </div>
              <p className="text-white/60 text-sm mb-3">{skill.category}</p>
              <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${skill.level}%` } : {}}
                  transition={{ delay: 1.4 + i * 0.1, duration: 1 }}
                  className="h-2 rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)`,
                    boxShadow: `0 0 10px ${skill.color}66`,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Core Competencies */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.8 }}
          className="glass rounded-2xl p-8 md:p-12"
        >
          <h3 className="text-3xl font-bold text-primary mb-8 text-center md:text-left">
            Core Competencies
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                icon: '🤖',
                title: 'Generative AI & Machine Learning',
                desc: 'LLMs, OpenAI API, GANs, Model Fine-tuning, Explainable AI (SHAP, LIME), Deployment & Monitoring',
              },
              {
                icon: '💻',
                title: 'Programming',
                desc: 'Python (Pandas, scikit-learn, TensorFlow, PyTorch), SQL, R, Java, C, C++, JavaScript, Next.js',
              },
              {
                icon: '☁️',
                title: 'Data Engineering & Cloud',
                desc: 'ETL/ELT Pipelines, Apache Spark, Databricks, Airflow, Dbt, Azure, AWS, GCP, Kubernetes, CI/CD, Git',
              },
              {
                icon: '📊',
                title: 'Data Visualization & BI',
                desc: 'Power BI, Tableau, Advanced Excel, Dashboard Design',
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 2 + i * 0.1 }}
                whileHover={{ scale: 1.02, x: 5 }}
                className="bg-white/5 rounded-xl p-6 border border-white/10 hover:border-primary/50 transition-all"
              >
                <div className="flex items-start space-x-3">
                  <span className="text-4xl">{item.icon}</span>
                  <div>
                    <h4 className="text-white font-semibold text-lg mb-2">{item.title}</h4>
                    <p className="text-white/70 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
