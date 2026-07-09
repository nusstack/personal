import React, { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { resumeData } from '../data/resume'
import Lightfall from './Lightfall'

const Hero = () => {
  const [currentText, setCurrentText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const titles = ['Java后端工程师', 'DDD实践者', '高并发系统设计']

  useEffect(() => {
    const currentTitle = titles[currentIndex]
    let charIndex = 0
    let isDeleting = false
    let timeout

    const type = () => {
      if (!isDeleting && charIndex <= currentTitle.length) {
        setCurrentText(currentTitle.substring(0, charIndex))
        charIndex++
        timeout = setTimeout(type, 100)
      } else if (isDeleting && charIndex >= 0) {
        setCurrentText(currentTitle.substring(0, charIndex))
        charIndex--
        timeout = setTimeout(type, 50)
      } else if (charIndex === currentTitle.length && !isDeleting) {
        isDeleting = true
        timeout = setTimeout(type, 2000)
      } else if (charIndex === 0 && isDeleting) {
        isDeleting = false
        setCurrentIndex((prev) => (prev + 1) % titles.length)
      }
    }

    timeout = setTimeout(type, 500)
    return () => clearTimeout(timeout)
  }, [currentIndex])

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-900" style={{ width: '100%', height: '100vh' }}>
        <Lightfall
          colors={['#6366f1', '#8b5cf6', '#ec4899']}
          backgroundColor="#0A29FF"
          speed={1}
          streakCount={6}
          streakWidth={1}
          streakLength={1.2}
          glow={1}
          density={1}
          twinkle={0.8}
          zoom={2}
          backgroundGlow={0.5}
          mouseInteraction={true}
          mouseStrength={1}
          mouseRadius={0.5}
        />
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-dark-900/50" />

      {/* Main Content */}
      <div className="relative z-10 text-center px-6 max-w-[1700px] mx-auto">
        <div className="rounded-b-xl rounded-t-none p-8 md:p-12">

          {/* Main Title */}
          <h1 className="mt-12 text-4xl md:text-6xl lg:text-7xl font-bold">
            <span className="text-white">你好，我是 </span>
            <span className="gradient-text">{resumeData.name}</span>
          </h1>

          <div className="mt-6 flex items-center justify-center gap-2 text-xl md:text-2xl">
            <span className="text-gray-400">{'>'}</span>
            <span className="gradient-text font-medium">{currentText}</span>
            <span className="inline-block w-0.5 h-6 bg-primary-400 animate-pulse ml-1" />
          </div>

          <p className="mt-8 text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            专注于企业级后端系统开发，热爱技术，擅长高并发系统设计与性能优化
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#projects"
              className="px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-500 rounded-xl font-medium text-lg hover:from-primary-500 hover:to-primary-400 transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/30 hover:-translate-y-1"
            >
              查看项目
            </a>
            <a
              href="#contact"
              className="px-8 py-4 glass rounded-xl font-medium text-lg hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
            >
              联系方式
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 hover:text-primary-400 transition-colors cursor-pointer"
      >
        <span className="text-sm">滚动探索</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </button>
    </section>
  )
}

export default Hero
