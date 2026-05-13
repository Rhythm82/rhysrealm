import { motion } from 'framer-motion'

const petals = [
  { left: '104%', top: '-8%', delay: 0, duration: 9.2, size: 8, rotate: 24, drift: 54 },
  { left: '92%', top: '-12%', delay: 0.9, duration: 10.4, size: 7, rotate: -18, drift: 62 },
  { left: '82%', top: '0%', delay: 1.7, duration: 9.6, size: 10, rotate: 32, drift: 48 },
  { left: '72%', top: '-10%', delay: 0.4, duration: 11.2, size: 8, rotate: -28, drift: 58 },
  { left: '64%', top: '2%', delay: 2.1, duration: 10, size: 9, rotate: 18, drift: 44 },
  { left: '96%', top: '14%', delay: 1.2, duration: 10.8, size: 6, rotate: -34, drift: 52 },
  { left: '86%', top: '8%', delay: 2.8, duration: 9, size: 8, rotate: 26, drift: 66 },
]

export function PetalStorm({ dense = false, subtle = false }) {
  const visiblePetals = dense ? petals : petals.slice(0, 5)
  const peakOpacity = subtle ? 0.38 : 0.48

  return (
    <div className="pointer-events-none absolute inset-0 z-[12] overflow-hidden">
      {visiblePetals.map((petal, index) => (
        <motion.span
          key={`${petal.left}-${petal.delay}`}
          className="absolute rounded-[70%_20%_70%_20%] bg-gradient-to-br from-pink-100 via-fuchsia-200 to-rose-300 shadow-[0_0_12px_rgba(244,114,182,0.45)]"
          style={{
            left: petal.left,
            top: petal.top,
            width: petal.size,
            height: petal.size * 1.55,
          }}
          animate={{
            x: ['0vw', `-${petal.drift / 2}vw`, `-${petal.drift}vw`],
            y: ['0vh', '48vh', '104vh'],
            rotate: [petal.rotate, petal.rotate + 140, petal.rotate + 320],
            opacity: [0, peakOpacity, 0],
            scale: [0.75, 1, 0.78],
          }}
          transition={{
            duration: petal.duration + index * 0.24,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  )
}
