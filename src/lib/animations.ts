// Framer Motion animation variants and configurations

export const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
}

export const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
}

export const staggerItem = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] }
}

export const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: 'easeOut' }
}

export const fadeInDown = {
  initial: { opacity: 0, y: -30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: 'easeOut' }
}

export const fadeInLeft = {
  initial: { opacity: 0, x: -30 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.5, ease: 'easeOut' }
}

export const fadeInRight = {
  initial: { opacity: 0, x: 30 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.5, ease: 'easeOut' }
}

export const scaleIn = {
  initial: { scale: 0.9, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
}

export const rotateIn = {
  initial: { rotate: -180, opacity: 0 },
  animate: { rotate: 0, opacity: 1 },
  transition: { duration: 0.6, ease: [0.68, -0.55, 0.265, 1.55] }
}

// Hero section animations
export const heroContent = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1], delay: 0.2 }
}

export const heroBowl = {
  initial: { scale: 0, rotate: -180 },
  animate: { scale: 1, rotate: 0 },
  transition: { duration: 1, ease: [0.68, -0.55, 0.265, 1.55], delay: 0.4 }
}

export const floatingIngredient = {
  animate: {
    y: [0, -20, 0],
    rotate: [0, 10, -10, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
}

// Ramen Builder animations
export const ingredientHover = {
  rest: { scale: 1, rotate: 0 },
  hover: { 
    scale: 1.05, 
    rotate: 5,
    transition: { duration: 0.2, ease: 'easeOut' }
  },
  tap: { scale: 0.95 }
}

export const ingredientDrop = {
  initial: { y: -100, opacity: 0, scale: 0.5, rotate: 0 },
  animate: { 
    y: 0, 
    opacity: 1, 
    scale: 1, 
    rotate: 360,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1],
      rotate: { duration: 0.8 }
    }
  }
}

export const bowlStir = {
  animate: {
    rotate: [0, 360, 720],
    transition: {
      duration: 1,
      ease: 'linear'
    }
  }
}

export const brothSwirl = {
  animate: {
    rotate: [0, 2, -1, 1, 0],
    scale: [1, 1.02, 1.01, 1.02, 1],
    transition: {
      duration: 8,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
}

export const steamAnimation = {
  initial: { y: 0, opacity: 0.8, scale: 1 },
  animate: {
    y: -80,
    opacity: 0,
    scale: 1.5,
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeOut'
    }
  }
}

// Gallery animations
export const galleryCard = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  hover: { 
    scale: 1.02,
    y: -4,
    transition: { duration: 0.2 }
  },
  transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
}

export const infiniteScroll = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: 'easeOut' }
}

// Vote animations
export const voteSuccess = {
  initial: { scale: 1 },
  animate: {
    scale: [1, 1.3, 1],
    rotate: [0, 10, 0],
    transition: {
      duration: 0.5,
      ease: [0.68, -0.55, 0.265, 1.55]
    }
  }
}

export const voteError = {
  animate: {
    x: [-5, 5, -5, 5, 0],
    transition: {
      duration: 0.5,
      ease: 'linear'
    }
  }
}

// Achievement animations
export const achievementUnlock = {
  initial: { x: 100, opacity: 0, scale: 0.8 },
  animate: { 
    x: 0, 
    opacity: 1, 
    scale: [0.8, 1.1, 1],
    transition: {
      duration: 0.5,
      ease: [0.68, -0.55, 0.265, 1.55]
    }
  },
  exit: {
    x: 100,
    opacity: 0,
    transition: { duration: 0.3, delay: 3 }
  }
}

export const pointsBurst = {
  initial: { scale: 1, y: 0, opacity: 1 },
  animate: {
    scale: [1, 1.5, 2],
    y: [0, -20, -40],
    opacity: [1, 1, 0],
    transition: {
      duration: 1,
      ease: 'easeOut'
    }
  }
}

export const levelUp = {
  initial: { scale: 0, rotate: -180 },
  animate: {
    scale: [0, 1.2, 1],
    rotate: [0, 360],
    transition: {
      duration: 0.8,
      ease: [0.68, -0.55, 0.265, 1.55]
    }
  }
}

// Loading animations
export const spinnerRotate = {
  animate: {
    rotate: 360,
    transition: {
      duration: 1,
      repeat: Infinity,
      ease: 'linear'
    }
  }
}

export const skeletonPulse = {
  animate: {
    opacity: [1, 0.5, 1],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
}

// Modal animations
export const modalOverlay = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.2 }
}

export const modalContent = {
  initial: { scale: 0.9, opacity: 0, y: 20 },
  animate: { scale: 1, opacity: 1, y: 0 },
  exit: { scale: 0.9, opacity: 0, y: 20 },
  transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
}

// Share modal specific
export const shareButtons = {
  initial: { opacity: 0, x: -20 },
  animate: (index: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: index * 0.1,
      duration: 0.3
    }
  })
}

// Organic blob animations
export const blobMorph = {
  animate: {
    borderRadius: [
      '67% 33% 70% 30% / 30% 68% 32% 70%',
      '30% 70% 30% 70% / 70% 30% 70% 30%',
      '70% 30% 60% 40% / 40% 60% 40% 60%',
      '40% 60% 30% 70% / 60% 40% 70% 30%',
      '67% 33% 70% 30% / 30% 68% 32% 70%'
    ],
    x: [0, 20, -20, 30, 0],
    y: [0, -30, 20, 10, 0],
    scale: [1, 1.1, 0.95, 1.05, 1],
    transition: {
      duration: 12,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
}

// Parallax scroll effects
export const parallaxY = (offset: number = 100) => ({
  initial: { y: -offset },
  animate: { y: offset },
  transition: { ease: 'linear' }
})

// Text animations
export const textReveal = {
  initial: { 
    opacity: 0,
    y: 20,
    clipPath: 'inset(100% 0% 0% 0%)'
  },
  animate: {
    opacity: 1,
    y: 0,
    clipPath: 'inset(0% 0% 0% 0%)',
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1]
    }
  }
}

export const typewriter = {
  initial: { width: 0 },
  animate: {
    width: '100%',
    transition: {
      duration: 2,
      ease: 'linear'
    }
  }
}

// Gradient animations
export const gradientShift = {
  animate: {
    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
    transition: {
      duration: 8,
      repeat: Infinity,
      ease: 'linear'
    }
  }
}

// Ripple effect for buttons
export const ripple = {
  initial: { scale: 0, opacity: 0.5 },
  animate: {
    scale: 4,
    opacity: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    }
  }
}

// Custom easing functions
export const customEasing = {
  bounce: [0.68, -0.55, 0.265, 1.55],
  smooth: [0.4, 0, 0.2, 1],
  elastic: [0.68, -0.6, 0.32, 1.6],
  sharp: [0.4, 0, 0.6, 1]
}

// Scroll-triggered animations
export const scrollFadeUp = {
  offscreen: { y: 50, opacity: 0 },
  onscreen: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.4, 0, 0.2, 1]
    }
  }
}

export const scrollScale = {
  offscreen: { scale: 0.8, opacity: 0 },
  onscreen: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1]
    }
  }
}

export const scrollRotate = {
  offscreen: { rotate: -10, opacity: 0 },
  onscreen: {
    rotate: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.68, -0.55, 0.265, 1.55]
    }
  }
}

// Complex composed animations
export const heroEntrance = {
  container: {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  },
  title: {
    initial: { opacity: 0, y: 40, scale: 0.9 },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.68, -0.55, 0.265, 1.55]
      }
    }
  },
  subtitle: {
    initial: { opacity: 0, y: 30 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1]
      }
    }
  },
  cta: {
    initial: { opacity: 0, scale: 0 },
    animate: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.68, -0.55, 0.265, 1.55]
      }
    }
  }
}

// Utility function to create custom spring animations
export const spring = (stiffness = 100, damping = 10) => ({
  type: 'spring',
  stiffness,
  damping,
  mass: 1
})

// Gesture animations
export const dragConstraints = {
  top: -50,
  left: -50,
  right: 50,
  bottom: 50
}

export const dragTransition = {
  bounceStiffness: 600,
  bounceDamping: 10
}

// Hover lift effect for cards
export const cardLift = {
  rest: {
    y: 0,
    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)'
  },
  hover: {
    y: -8,
    boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)',
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1]
    }
  }
}