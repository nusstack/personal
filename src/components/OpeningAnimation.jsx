import React, { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import './OpeningAnimation.css'

const OpeningAnimation = ({ onComplete }) => {
  const containerRef = useRef(null)
  const curtainRef = useRef(null)
  const titleRef = useRef(null)
  const lineRef = useRef(null)

  useLayoutEffect(() => {
    gsap.set(curtainRef.current, { scaleY: 1, transformOrigin: 'top center' })
    gsap.set([titleRef.current, lineRef.current], { opacity: 0 })
  }, [])

  useEffect(() => {

    const tl = gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete()
      }
    })

    tl.fromTo(titleRef.current,
      {
        opacity: 0,
        y: 60,
        skewY: 5,
        filter: 'blur(10px)'
      },
      {
        opacity: 1,
        y: 0,
        skewY: 0,
        filter: 'blur(0px)',
        duration: 1.2,
        ease: 'power3.out'
      }
    )

    tl.fromTo(lineRef.current,
      {
        scaleX: 0,
        opacity: 0
      },
      {
        scaleX: 1,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.inOut'
      },
      '-=0.4'
    )

    tl.to([titleRef.current, lineRef.current],
      {
        opacity: 0,
        y: -50,
        filter: 'blur(10px)',
        duration: 0.6,
        ease: 'power2.in',
        stagger: 0.08
      },
      '+=1.5'
    )

    tl.to(curtainRef.current,
      {
        scaleY: 0,
        duration: 1,
        ease: 'expo.inOut'
      },
      '-=0.3'
    )

    tl.set(containerRef.current, { display: 'none' })

    return () => {
      tl.kill()
    }
  }, [onComplete])

  return (
    <div ref={containerRef} className="opening-animation-container">
      <div ref={curtainRef} className="curtain" />
      <div className="opening-content">
        <h1 ref={titleRef} className="opening-name">
          陈斌的个人简介
        </h1>
        <div ref={lineRef} className="opening-line" />
      </div>
    </div>
  )
}

export default OpeningAnimation
