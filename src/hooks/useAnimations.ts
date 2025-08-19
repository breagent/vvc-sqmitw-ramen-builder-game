'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { useInView } from 'framer-motion'

// Hook for scroll-triggered animations
export const useScrollAnimation = (threshold = 0.1) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: threshold })
  
  return { ref, isInView }
}

// Hook for parallax scrolling effect
export const useParallax = (speed = 0.5) => {
  const [offsetY, setOffsetY] = useState(0)
  
  useEffect(() => {
    const handleScroll = () => {
      setOffsetY(window.scrollY * speed)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [speed])
  
  return offsetY
}

// Hook for mouse position tracking
export const useMousePosition = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])
  
  return mousePosition
}

// Hook for ripple effect on click
export const useRipple = () => {
  const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([])
  
  const createRipple = useCallback((event: React.MouseEvent<HTMLElement>) => {
    const element = event.currentTarget
    const rect = element.getBoundingClientRect()
    const ripple = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      id: Date.now()
    }
    
    setRipples(prev => [...prev, ripple])
    
    setTimeout(() => {
      setRipples(prev => prev.filter(r => r.id !== ripple.id))
    }, 600)
  }, [])
  
  return { ripples, createRipple }
}

// Hook for stagger animation on children
export const useStaggerAnimation = (delay = 0.1) => {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  
  useEffect(() => {
    if (isInView) {
      setIsVisible(true)
    }
  }, [isInView])
  
  const getChildProps = (index: number) => ({
    style: {
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: `all 0.5s ease-out ${index * delay}s`
    }
  })
  
  return { ref, getChildProps, isVisible }
}

// Hook for typing animation
export const useTypewriter = (text: string, speed = 50) => {
  const [displayText, setDisplayText] = useState('')
  const [isTyping, setIsTyping] = useState(true)
  
  useEffect(() => {
    let index = 0
    setIsTyping(true)
    
    const timer = setInterval(() => {
      if (index < text.length) {
        setDisplayText(prev => prev + text[index])
        index++
      } else {
        setIsTyping(false)
        clearInterval(timer)
      }
    }, speed)
    
    return () => clearInterval(timer)
  }, [text, speed])
  
  return { displayText, isTyping }
}

// Hook for countdown animation
export const useCountdown = (targetNumber: number, duration = 2000) => {
  const [count, setCount] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  
  const startCountdown = useCallback(() => {
    setIsAnimating(true)
    const increment = targetNumber / (duration / 16)
    let current = 0
    
    const timer = setInterval(() => {
      current += increment
      if (current >= targetNumber) {
        setCount(targetNumber)
        setIsAnimating(false)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, 16)
    
    return () => clearInterval(timer)
  }, [targetNumber, duration])
  
  return { count, isAnimating, startCountdown }
}

// Hook for intersection observer with multiple thresholds
export const useProgressiveReveal = (thresholds = [0.1, 0.25, 0.5, 0.75, 1]) => {
  const [visibilityRatio, setVisibilityRatio] = useState(0)
  const ref = useRef<HTMLElement>(null)
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisibilityRatio(entry.intersectionRatio)
      },
      { threshold: thresholds }
    )
    
    if (ref.current) {
      observer.observe(ref.current)
    }
    
    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [thresholds])
  
  return { ref, visibilityRatio }
}

// Hook for smooth scroll to element
export const useSmoothScroll = () => {
  const scrollToElement = useCallback((elementId: string, offset = 0) => {
    const element = document.getElementById(elementId)
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({
        top,
        behavior: 'smooth'
      })
    }
  }, [])
  
  return scrollToElement
}

// Hook for detecting scroll direction
export const useScrollDirection = () => {
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down' | null>(null)
  const [prevOffset, setPrevOffset] = useState(0)
  
  useEffect(() => {
    const handleScroll = () => {
      const currentOffset = window.scrollY
      
      if (currentOffset > prevOffset) {
        setScrollDirection('down')
      } else if (currentOffset < prevOffset) {
        setScrollDirection('up')
      }
      
      setPrevOffset(currentOffset)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [prevOffset])
  
  return scrollDirection
}

// Hook for animated value changes
export const useAnimatedValue = (value: number, duration = 1000) => {
  const [animatedValue, setAnimatedValue] = useState(value)
  const previousValue = useRef(value)
  
  useEffect(() => {
    const startValue = previousValue.current
    const endValue = value
    const startTime = Date.now()
    
    const animate = () => {
      const now = Date.now()
      const progress = Math.min((now - startTime) / duration, 1)
      const easeProgress = 1 - Math.pow(1 - progress, 3) // Ease out cubic
      
      const currentValue = startValue + (endValue - startValue) * easeProgress
      setAnimatedValue(currentValue)
      
      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        previousValue.current = endValue
      }
    }
    
    requestAnimationFrame(animate)
  }, [value, duration])
  
  return animatedValue
}

// Hook for confetti or particle effects
export const useParticles = () => {
  const [particles, setParticles] = useState<Array<{
    id: number
    x: number
    y: number
    size: number
    color: string
  }>>([])
  
  const createParticles = useCallback((x: number, y: number, count = 20) => {
    const colors = ['#E63946', '#F4A261', '#2A9D8F', '#FFD700']
    const newParticles = Array.from({ length: count }, (_, i) => ({
      id: Date.now() + i,
      x: x + (Math.random() - 0.5) * 100,
      y: y + (Math.random() - 0.5) * 100,
      size: Math.random() * 10 + 5,
      color: colors[Math.floor(Math.random() * colors.length)]
    }))
    
    setParticles(prev => [...prev, ...newParticles])
    
    setTimeout(() => {
      setParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)))
    }, 1000)
  }, [])
  
  return { particles, createParticles }
}

// Hook for drag and drop with animation
export const useDragAnimation = () => {
  const [isDragging, setIsDragging] = useState(false)
  const [dragPosition, setDragPosition] = useState({ x: 0, y: 0 })
  
  const handleDragStart = useCallback(() => {
    setIsDragging(true)
  }, [])
  
  const handleDragEnd = useCallback(() => {
    setIsDragging(false)
    setDragPosition({ x: 0, y: 0 })
  }, [])
  
  const handleDrag = useCallback((x: number, y: number) => {
    if (isDragging) {
      setDragPosition({ x, y })
    }
  }, [isDragging])
  
  return {
    isDragging,
    dragPosition,
    handleDragStart,
    handleDragEnd,
    handleDrag
  }
}

// Hook for achievement notifications
export const useAchievement = () => {
  const [achievements, setAchievements] = useState<Array<{
    id: number
    title: string
    description: string
    icon: string
  }>>([])
  
  const showAchievement = useCallback((title: string, description: string, icon = '🏆') => {
    const achievement = {
      id: Date.now(),
      title,
      description,
      icon
    }
    
    setAchievements(prev => [...prev, achievement])
    
    setTimeout(() => {
      setAchievements(prev => prev.filter(a => a.id !== achievement.id))
    }, 5000)
  }, [])
  
  return { achievements, showAchievement }
}

// Hook for ingredient drop animation
export const useIngredientDrop = () => {
  const [droppingIngredients, setDroppingIngredients] = useState<Array<{
    id: number
    type: string
    x: number
    y: number
  }>>([])
  
  const dropIngredient = useCallback((type: string, x: number, y: number) => {
    const ingredient = {
      id: Date.now(),
      type,
      x,
      y
    }
    
    setDroppingIngredients(prev => [...prev, ingredient])
    
    setTimeout(() => {
      setDroppingIngredients(prev => prev.filter(i => i.id !== ingredient.id))
    }, 600)
  }, [])
  
  return { droppingIngredients, dropIngredient }
}