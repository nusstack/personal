import React, { useEffect, useRef } from 'react'
import { User, GraduationCap, Award, Mail, Phone, ChevronRight } from 'lucide-react'
import { gsap, ScrollTrigger } from '../utils/gsapAnimations'
import { resumeData } from '../data/resume'

const About = () => {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const avatarRef = useRef(null)
  const infoCardsRef = useRef([])
  const contentRef = useRef(null)
  const skillsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 85%',
            once: true
          }
        }
      )

      gsap.fromTo(avatarRef.current,
        { opacity: 0, x: -60 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: avatarRef.current,
            start: 'top 80%',
            once: true
          }
        }
      )

      gsap.fromTo(infoCardsRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: avatarRef.current,
            start: 'top 70%',
            once: true
          }
        }
      )

      gsap.fromTo(contentRef.current,
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 80%',
            once: true
          }
        }
      )

      gsap.fromTo(skillsRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'back.out(1.2)',
          stagger: 0.03,
          scrollTrigger: {
            trigger: skillsRef.current[0],
            start: 'top 85%',
            once: true
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const SkillTag = ({ children, index }) => (
    <span
      ref={el => el && (skillsRef.current[index] = el)}
      className="px-3 py-1.5 glass rounded-lg text-sm text-gray-300 hover:bg-primary-500/20 hover:text-primary-300 transition-all duration-300"
    >
      {children}
    </span>
  )

  return (
    <section id="about" ref={sectionRef} className="py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.1),transparent_50%)]" />

      <div className="relative max-w-[1700px] mx-auto px-6">
        {/* Section Header */}
        <div ref={headerRef} className="text-center mb-20">
          <span className="text-primary-400 font-mono text-sm tracking-wider">01. 关于我</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
            个人信息 <span className="gradient-text">About</span>
          </h2>
          <div className="mt-6 w-24 h-1 bg-gradient-to-r from-primary-500 to-purple-500 mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Left Column - Avatar & Basic Info */}
          <div className="lg:col-span-2">
            <div className="sticky top-32">
              {/* Avatar */}
              <div ref={avatarRef} className="relative mb-8">
                <div className="w-64 h-64 mx-auto rounded-2xl bg-gradient-to-br from-primary-500/30 to-purple-500/30 p-1">
                  <div className="w-full h-full rounded-2xl bg-dark-700 flex items-center justify-center overflow-hidden">
                    {resumeData.avatar ? (
                      <img src={resumeData.avatar} alt={resumeData.name} className="w-full h-full object-cover rounded-2xl" />
                    ) : (
                      <div className="text-center">
                        <User size={80} className="text-primary-400/50 mx-auto" />
                        <p className="text-gray-500 mt-4 text-sm">点击添加头像</p>
                      </div>
                    )}
                  </div>
                </div>
                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-500/20 rounded-full blur-xl" />
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-500/20 rounded-full blur-xl" />
              </div>

              {/* Basic Info Cards */}
              <div className="space-y-4">
                {[
                  { icon: User, color: 'primary', label: '姓名', value: resumeData.name },
                  { icon: GraduationCap, color: 'purple', label: '教育背景', value: resumeData.education.school, subtext: resumeData.education.degree },
                  { icon: Mail, color: 'cyan', label: '邮箱', value: resumeData.email, link: true },
                  { icon: Phone, color: 'green', label: '电话', value: resumeData.phone },
                ].map((item, index) => (
                  <div
                    key={item.label}
                    ref={el => el && (infoCardsRef.current[index] = el)}
                    className="glass rounded-xl p-4 flex items-center gap-4"
                  >
                    <div className={`w-10 h-10 rounded-lg bg-${item.color}-500/20 flex items-center justify-center`}>
                      <item.icon size={20} className={`text-${item.color}-400`} />
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">{item.label}</p>
                      {item.link ? (
                        <a href={`mailto:${item.value}`} className="text-white font-medium hover:text-primary-400 transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-white font-medium">{item.value}</p>
                      )}
                      {item.subtext && <p className="text-gray-400 text-sm">{item.subtext}</p>}
                    </div>
                  </div>
                ))}

                {/* Honors */}
                <div
                  ref={el => el && (infoCardsRef.current[4] = el)}
                  className="glass rounded-xl p-4"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Award size={18} className="text-yellow-400" />
                    <span className="text-gray-400 text-sm">荣誉奖项</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {resumeData.education.honors.map((honor, index) => (
                      <span key={index} className="px-3 py-1 bg-yellow-500/10 text-yellow-400 rounded-lg text-sm">
                        {honor}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Skills & Introduction */}
          <div ref={contentRef} className="lg:col-span-3">
            {/* Self Introduction */}
            <div className="mb-10">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <ChevronRight size={24} className="text-primary-400" />
                个人简介
              </h3>
              <div className="glass rounded-2xl p-6">
                <p className="text-gray-300 leading-relaxed text-lg">
                  {resumeData.about.description}
                </p>
              </div>
            </div>

            {/* Technical Skills */}
            <div className="mb-10">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <ChevronRight size={24} className="text-primary-400" />
                技术栈
              </h3>

              <div className="space-y-6">
                {[
                  { title: '// 语言 & 框架', skills: [...resumeData.skills.languages, ...resumeData.skills.frameworks] },
                  { title: '// 数据层 & 中间件', skills: [...resumeData.skills.databases, ...resumeData.skills.middleware] },
                  { title: '// 工具 & 理念', skills: [...resumeData.skills.tools, ...resumeData.skills.concepts] },
                ].map((group, groupIndex) => (
                  <div key={group.title}>
                    <h4 className="text-gray-400 text-sm mb-3 font-mono">{group.title}</h4>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill, skillIndex) => {
                        const globalIndex = groupIndex * 10 + skillIndex
                        return <SkillTag key={skill} index={globalIndex}>{skill}</SkillTag>
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Self Evaluation */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <ChevronRight size={24} className="text-primary-400" />
                自我评价
              </h3>
              <div className="glass rounded-2xl p-6 border-l-4 border-primary-500">
                <p className="text-gray-300 leading-relaxed">
                  {resumeData.selfEvaluation}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
