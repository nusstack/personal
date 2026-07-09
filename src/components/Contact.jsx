import React, { useEffect, useRef } from 'react'
import { Mail, Phone, Github, Linkedin, MapPin, MessageCircle, Coffee } from 'lucide-react'
import { gsap, ScrollTrigger } from '../utils/gsapAnimations'
import { resumeData } from '../data/resume'

const Contact = () => {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const contactCardsRef = useRef([])
  const socialRef = useRef(null)
  const coffeeRef = useRef(null)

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

      gsap.fromTo(contactCardsRef.current,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: contactCardsRef.current[0],
            start: 'top 85%',
            once: true
          }
        }
      )

      gsap.fromTo(socialRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: socialRef.current,
            start: 'top 90%',
            once: true
          }
        }
      )

      gsap.fromTo(coffeeRef.current,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: coffeeRef.current,
            start: 'top 90%',
            once: true
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const scrollToHero = () => {
    document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="contact" ref={sectionRef} className="relative min-h-screen flex flex-col justify-center">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 to-dark-900" />
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 w-full h-[60%] bg-gradient-to-t from-primary-500/5 to-transparent" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-[128px]" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-[128px]" />
      </div>

      <div className="relative max-w-[1700px] mx-auto px-6 py-32 w-full">
        {/* Section Header */}
        <div ref={headerRef} className="text-center mb-16">
          <span className="text-primary-400 font-mono text-sm tracking-wider">03. 联系方式</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
            保持联系 <span className="gradient-text">Get In Touch</span>
          </h2>
          <div className="mt-6 w-24 h-1 bg-gradient-to-r from-primary-500 to-purple-500 mx-auto rounded-full" />
          <p className="mt-6 text-gray-400 max-w-xl mx-auto">
            无论是工作机会、项目合作还是技术交流，都欢迎与我联系
          </p>
        </div>

        <div className="grid lg:grid-cols-1 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-white mb-8">联系方式</h3>
            
            <div className="space-y-6">
              {/* Email */}
              <a
                ref={el => el && (contactCardsRef.current[0] = el)}
                href={`mailto:${resumeData.email}`}
                className="flex items-center gap-5 p-5 glass rounded-xl hover:bg-primary-500/10 transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-xl bg-primary-500/20 flex items-center justify-center group-hover:bg-primary-500/30 transition-colors">
                  <Mail size={24} className="text-primary-400" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm mb-1">邮箱</p>
                  <p className="text-white font-medium group-hover:text-primary-400 transition-colors">
                    {resumeData.email}
                  </p>
                </div>
              </a>

              {/* Phone */}
              <a
                ref={el => el && (contactCardsRef.current[1] = el)}
                href={`tel:${resumeData.phone}`}
                className="flex items-center gap-5 p-5 glass rounded-xl hover:bg-green-500/10 transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-xl bg-green-500/20 flex items-center justify-center group-hover:bg-green-500/30 transition-colors">
                  <Phone size={24} className="text-green-400" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm mb-1">电话</p>
                  <p className="text-white font-medium group-hover:text-green-400 transition-colors">
                    {resumeData.phone}
                  </p>
                </div>
              </a>

              {/* Location */}
              <div
                ref={el => el && (contactCardsRef.current[2] = el)}
                className="flex items-center gap-5 p-5 glass rounded-xl"
              >
                <div className="w-14 h-14 rounded-xl bg-purple-500/20 flex items-center justify-center">
                  <MapPin size={24} className="text-purple-400" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm mb-1">所在地</p>
                  <p className="text-white font-medium">中国</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div ref={socialRef} className="mt-10">
              <h4 className="text-gray-400 text-sm mb-4 font-mono">// 社交媒体</h4>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 glass rounded-xl flex items-center justify-center hover:bg-gray-500/20 transition-all duration-300 hover:-translate-y-1">
                  <Github size={22} className="text-gray-400 hover:text-white transition-colors" />
                </a>
                <a href="#" className="w-12 h-12 glass rounded-xl flex items-center justify-center hover:bg-blue-500/20 transition-all duration-300 hover:-translate-y-1">
                  <Linkedin size={22} className="text-gray-400 hover:text-blue-400 transition-colors" />
                </a>
                <a href="#" className="w-12 h-12 glass rounded-xl flex items-center justify-center hover:bg-green-500/20 transition-all duration-300 hover:-translate-y-1">
                  <MessageCircle size={22} className="text-gray-400 hover:text-green-400 transition-colors" />
                </a>
              </div>
            </div>

            {/* Coffee Card */}
            <div ref={coffeeRef} className="mt-10 glass rounded-2xl p-6 border border-dashed border-primary-500/30">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center">
                  <Coffee size={24} className="text-yellow-400" />
                </div>
                <div>
                  <p className="text-white font-medium">Buy Me a Coffee</p>
                  <p className="text-gray-500 text-sm mt-1">支持开源，共同成长</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative py-8 border-t border-dark-700">
        <div className="max-w-[1700px] mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-gray-500 text-sm">陈斌的个人简介</span>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={scrollToHero}
                className="text-gray-500 hover:text-primary-400 transition-colors text-sm"
              >
                返回顶部
              </button>
              <span className="text-gray-700">|</span>
              <span className="text-gray-500 text-sm">
                期待加入你们
              </span>
            </div>
          </div>
        </div>
      </footer>
    </section>
  )
}

export default Contact
