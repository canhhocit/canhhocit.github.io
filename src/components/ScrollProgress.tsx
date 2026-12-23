import React from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.25,
  })

  return (
    <motion.div
      aria-hidden="true"
      className="absolute left-0 right-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-blue-600 to-cyan-500"
      style={{ scaleX }}
    />
  )
}
