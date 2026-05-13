import { motion } from 'framer-motion'

const particles = [
  { left: '8%', top: '12%', size: 3, delay: 0.1, drift: 18 },
  { left: '18%', top: '78%', size: 2, delay: 0.8, drift: -14 },
  { left: '31%', top: '28%', size: 4, delay: 1.3, drift: 22 },
  { left: '42%', top: '66%', size: 2, delay: 0.4, drift: -18 },
  { left: '55%', top: '17%', size: 3, delay: 1.7, drift: 12 },
  { left: '63%', top: '83%', size: 2, delay: 0.6, drift: -20 },
  { left: '74%', top: '36%', size: 4, delay: 1.1, drift: 16 },
  { left: '86%', top: '58%', size: 3, delay: 0.2, drift: -12 },
  { left: '93%', top: '22%', size: 2, delay: 1.9, drift: 24 },
  { left: '12%', top: '48%', size: 2, delay: 2.2, drift: -16 },
  { left: '38%', top: '91%', size: 3, delay: 1.5, drift: 14 },
  { left: '69%', top: '6%', size: 2, delay: 0.9, drift: -10 },
]

const glowBlobs = [
  { className: 'left-[-12rem] top-[10%] size-80 bg-fuchsia-500/20', delay: 0 },
  { className: 'right-[-10rem] top-[38%] size-72 bg-cyan-400/15', delay: 1.1 },
  { className: 'bottom-[-12rem] left-[18%] size-96 bg-violet-600/20', delay: 0.6 },
]

export function FloatingParticles({ subtle = false }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {glowBlobs.map((blob) => (
        <motion.div
          key={blob.className}
          className={`absolute rounded-full blur-3xl ${blob.className}`}
          animate={{
            opacity: subtle ? [0.04, 0.1, 0.04] : [0.25, 0.48, 0.25],
            scale: [0.94, 1.12, 0.94],
          }}
          transition={{
            duration: 7,
            delay: blob.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {particles.map((particle, index) => (
        <motion.span
          key={index}
          className="absolute rounded-full bg-white shadow-[0_0_18px_rgba(216,180,254,0.95)]"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            x: [0, particle.drift, 0],
            y: [0, -28, 0],
            opacity: subtle ? [0.08, 0.28, 0.08] : [0.25, 0.9, 0.25],
            scale: [1, 1.8, 1],
          }}
          transition={{
            duration: 4.8 + index * 0.18,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}
