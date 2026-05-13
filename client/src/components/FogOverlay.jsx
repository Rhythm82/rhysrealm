import { motion } from 'framer-motion'

export function FogOverlay({ intensity = 'soft' }) {
  const opacity = intensity === 'strong' ? [0.18, 0.36, 0.18] : [0.1, 0.24, 0.1]
  const reverseOpacity = [opacity[1], opacity[0], opacity[1]]

  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      <motion.div
        className="absolute -left-1/4 top-[12%] h-44 w-[150%] rotate-[-4deg] bg-gradient-to-r from-transparent via-white/20 to-transparent blur-3xl"
        animate={{ x: ['-8%', '8%', '-8%'], opacity }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -right-1/3 bottom-[10%] h-52 w-[145%] rotate-[5deg] bg-gradient-to-r from-transparent via-cyan-100/16 to-transparent blur-3xl"
        animate={{ x: ['8%', '-10%', '8%'], opacity: reverseOpacity }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}
