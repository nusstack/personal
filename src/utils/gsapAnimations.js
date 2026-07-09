import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

ScrollTrigger.config({
  limitCallbacks: true,
  ignoreMobileResize: true
})

export const defaultEase = 'power3.out'
export const smoothEase = 'power2.inOut'

export const defaultDuration = {
  slow: 1.2,
  medium: 0.8,
  fast: 0.5,
}

export const staggerDelay = {
  slow: 0.15,
  medium: 0.1,
  fast: 0.05,
}

export function createTextMaskAnimation(element, vars = {}) {
  const tl = gsap.timeline()
  
  tl.fromTo(element, 
    { 
      clipPath: 'inset(100% 0% 0% 0%)',
      y: 30
    },
    {
      clipPath: 'inset(0% 0% 0% 0%)',
      y: 0,
      duration: vars.duration || 1.2,
      ease: vars.ease || defaultEase,
      delay: vars.delay || 0
    }
  )
  
  return tl
}

export function createRevealAnimation(element, vars = {}) {
  return gsap.fromTo(element,
    {
      clipPath: vars.clipPath || 'inset(0 100% 0 0)',
      opacity: vars.opacity !== undefined ? vars.opacity : 0,
      x: vars.x || -50,
      y: vars.y || 0,
      scale: vars.scale || 1.1,
    },
    {
      clipPath: 'inset(0 0% 0 0)',
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      duration: vars.duration || 1.2,
      ease: vars.ease || defaultEase,
      delay: vars.delay || 0,
    }
  )
}

export function createStaggerReveal(elements, vars = {}) {
  return gsap.fromTo(elements,
    {
      opacity: 0,
      y: vars.y || 60,
      scale: vars.scale || 0.95,
      rotateX: vars.rotateX || 15,
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      duration: vars.duration || 1,
      ease: vars.ease || defaultEase,
      stagger: vars.stagger || 0.1,
      delay: vars.delay || 0,
    }
  )
}

export function createParallaxImage(element, vars = {}) {
  return gsap.fromTo(element,
    { yPercent: vars.start || -10 },
    {
      yPercent: vars.end || 10,
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        start: vars.startTrigger || 'top bottom',
        end: vars.endTrigger || 'bottom top',
        scrub: vars.scrub || 1,
      }
    }
  )
}

export function createCurtainReveal(frontElement, backElement, vars = {}) {
  const tl = gsap.timeline()
  
  tl.fromTo(frontElement,
    { 
      scaleY: 1,
      transformOrigin: 'top center'
    },
    {
      scaleY: 0,
      duration: vars.duration || 1.5,
      ease: vars.ease || 'expo.inOut',
      delay: vars.delay || 0.3
    }
  )
  
  if (backElement) {
    tl.fromTo(backElement,
      { 
        opacity: 0,
        scale: 1.1
      },
      {
        opacity: 1,
        scale: 1,
        duration: vars.duration || 1.5,
        ease: vars.ease || defaultEase
      },
      '<'
    )
  }
  
  return tl
}

export function createSectionTitleAnimation(titleElements, vars = {}) {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: vars.trigger,
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    }
  })

  titleElements.forEach((el, i) => {
    if (el) {
      tl.fromTo(el,
        {
          opacity: 0,
          y: 80,
          scale: 0.9,
          rotateX: -20,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
          duration: vars.duration || 1.2,
          ease: vars.ease || defaultEase,
        },
        i * 0.1
      )
    }
  })

  return tl
}

export function setupScrollAnimations() {
  ScrollTrigger.refresh()
  
  return () => {
    ScrollTrigger.getAll().forEach(st => st.kill())
  }
}

export { gsap, ScrollTrigger }
