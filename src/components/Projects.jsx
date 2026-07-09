import React, { useEffect, useRef, useState } from 'react'
import { FolderGit2, ChevronRight, Layers, Zap, Shield } from 'lucide-react'
import { gsap, ScrollTrigger } from '../utils/gsapAnimations'
import { resumeData } from '../data/resume'
import BorderGlow from './BorderGlow'

const Projects = () => {
  const [expandedCards, setExpandedCards] = useState(null)
  const [clickedCard, setClickedCard] = useState(null)
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const cardsRef = useRef([])

  const handleCardClick = (index) => {
    setClickedCard(index)
    setExpandedCards(prev => {
      if (prev === null) {
        return new Set(projects.map((_, i) => i).filter(i => i !== index))
      } else if (prev.has(index)) {
        const newSet = new Set(prev)
        newSet.delete(index)
        return newSet.size === 0 ? null : newSet
      } else {
        const newSet = new Set(prev)
        newSet.add(index)
        return newSet
      }
    })
    setTimeout(() => setClickedCard(null), 300)
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 85%',
            once: true
          }
        }
      )

      cardsRef.current.forEach((card, index) => {
        if (!card) return

        gsap.fromTo(card,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            delay: Math.min(index * 0.1, 0.3),
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              once: true
            }
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const projects = resumeData.projects

  const ProjectCard = ({ project, index }) => {
    const isActive = expandedCards === null || expandedCards.has(index)

    return (
      <div
        ref={el => el && (cardsRef.current[index] = el)}
      >
        <div
          className={`group cursor-pointer transition-all duration-300 ${
            isActive ? 'scale-[1.02]' : ''
          } ${clickedCard === index ? 'scale-[0.98]' : ''}`}
          onClick={() => handleCardClick(index)}
        >
          <div
            className={`absolute inset-0 bg-primary-500/20 rounded-2xl transition-opacity duration-300 ${
              clickedCard === index ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            style={{
              animation: clickedCard === index ? 'ripple 0.6s ease-out' : 'none'
            }}
          />
          <BorderGlow
            borderRadius={16}
            backgroundColor="#120F17"
            edgeSensitivity={40}
            glowRadius={30}
            colors={['#c084fc', '#f472b6', '#38bdf8']}
            glowColor="268 100% 76%"
            animated={true}
          >
            <div className="p-6 md:p-8">
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-colors ${
                    isActive ? 'bg-purple-500/20' : 'bg-dark-600'
                  }`}>
                    <FolderGit2
                      size={28}
                      className={isActive ? 'text-purple-400' : 'text-gray-400'}
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-gray-500 text-sm mt-1">{project.period}</p>
                  </div>
                </div>
                <ChevronRight
                  size={20}
                  className={`text-gray-500 transition-all duration-300 ${isActive ? 'rotate-90 text-purple-400' : 'group-hover:translate-x-1'}`}
                />
              </div>

              {/* Description */}
              <p className="text-gray-400 leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-dark-600 rounded-lg text-sm text-gray-400 font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Expandable Content */}
              <div
                className={`overflow-hidden transition-all duration-500 ${
                  isActive ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="pt-6 border-t border-dark-600">
                  <h4 className="text-sm font-mono text-purple-400 mb-4">// 项目亮点</h4>
                  <ul className="space-y-3">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2 flex-shrink-0" />
                        <span className="text-gray-300 leading-relaxed">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </BorderGlow>
        </div>
      </div>
    )
  }

  return (
    <section id="projects" ref={sectionRef} className="py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(99,102,241,0.1),transparent_50%)]" />

      {/* Animated Grid */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="relative max-w-[1700px] mx-auto px-6">
        {/* Section Header */}
        <div ref={headerRef} className="text-center mb-20">
          <span className="text-purple-400 font-mono text-sm tracking-wider">02. 项目经历</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
            作品集 <span className="gradient-text">Projects</span>
          </h2>
          <div className="mt-6 w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full" />
          <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
            从业务分析到架构设计，每个项目都是技术与产品思维的结合
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Decorative Elements */}
        <div className="mt-20 flex justify-center gap-8 flex-wrap">
          {[
            { icon: Layers, color: 'purple', text: 'DDD架构' },
            { icon: Zap, color: 'pink', text: '高并发优化' },
            { icon: Shield, color: 'cyan', text: '系统安全' },
          ].map((item) => (
            <div key={item.text} className="glass rounded-full px-6 py-3 flex items-center gap-3">
              <item.icon size={20} className={`text-${item.color}-400`} />
              <span className="text-gray-400 text-sm">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
