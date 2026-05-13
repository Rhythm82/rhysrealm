import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FloatingParticles } from './FloatingParticles'

export function LoadingIntro({ onComplete }) {
  const [boom, setBoom] = useState(false)

  useEffect(() => {
    const boomTimer = window.setTimeout(() => setBoom(true), 1200)
    const doneTimer = window.setTimeout(onComplete, 1850)

    return () => {
      window.clearTimeout(boomTimer)
      window.clearTimeout(doneTimer)
    }
  }, [onComplete])

  return (
    <motion.section
      className="fixed inset-0 z-50 grid place-items-center overflow-hidden bg-[radial-gradient(circle_at_50%_35%,#2b1247_0%,#080611_48%,#000_100%)] px-6 text-center"
      exit={{ opacity: 0, filter: 'blur(18px)', scale: 1.04 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <FloatingParticles />

      <motion.div
        className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-fuchsia-300/80 to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: boom ? 1.5 : 0.35, opacity: boom ? 0.95 : 0.25 }}
        transition={{ duration: boom ? 0.18 : 1.1, ease: 'easeOut' }}
      />

      <motion.div
        className="absolute rounded-full bg-white"
        initial={{ width: 0, height: 0, opacity: 0 }}
        animate={boom ? { width: 900, height: 900, opacity: [0, 0.9, 0] } : {}}
        transition={{ duration: 0.62, ease: 'easeOut' }}
      />

      <motion.div
        className="relative z-20"
        initial={{ opacity: 0, y: 20, scale: 0.92, filter: 'blur(16px)' }}
        animate={{
          opacity: 1,
          y: 0,
          scale: boom ? 1.08 : 1,
          filter: boom ? 'blur(3px)' : 'blur(0px)',
        }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.p
          className="mb-3 text-xs font-semibold uppercase tracking-[0.45em] text-fuchsia-200/80"
          animate={{ opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          entering
        </motion.p>

        <h1 className="bg-gradient-to-r from-fuchsia-200 via-pink-200 to-cyan-200 bg-clip-text text-5xl font-black tracking-normal text-transparent drop-shadow-[0_0_28px_rgba(217,70,239,0.65)] sm:text-7xl">
          Rhys Realm
        </h1>

        <motion.p
          className="mx-auto mt-5 max-w-xs text-sm leading-6 text-violet-100/85 sm:max-w-lg sm:text-base"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.8 }}
        >
          Chapter 1: When the World Missed a Beat
        </motion.p>
      </motion.div>
    </motion.section>
  )
}
