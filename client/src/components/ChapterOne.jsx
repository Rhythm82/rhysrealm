import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import { FloatingParticles } from './FloatingParticles'
import { LoadingIntro } from './LoadingIntro'
import { MangaPanel } from './MangaPanel'
import { ChapterEnd } from './ChapterEnd'
import { panels } from '../data/panelsData'

export function ChapterOne() {
  const [showIntro, setShowIntro] = useState(true)

  const completeIntro = useCallback(() => {
    setShowIntro(false)
  }, [])

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-black text-white">
      <AnimatePresence mode="wait">
        {showIntro && (
          <LoadingIntro key="loading-intro" onComplete={completeIntro} />
        )}
      </AnimatePresence>

      <motion.div
        className="relative min-h-screen w-full overflow-x-hidden bg-black"
        initial={{ opacity: 0, filter: 'blur(18px)' }}
        animate={{
          opacity: showIntro ? 0 : 1,
          filter: showIntro ? 'blur(18px)' : 'blur(0px)',
        }}
        transition={{
          duration: 1,
          delay: showIntro ? 0 : 0.1,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <FloatingParticles subtle />

        <div className="pointer-events-none fixed left-4 top-4 z-[80] rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-[0.58rem] font-black uppercase tracking-[0.22em] text-white/55 backdrop-blur-md sm:left-6 sm:top-6">
          Rhys Realm
        </div>

        <section className="relative m-0 flex w-full flex-col gap-0 overflow-hidden bg-black p-0">
          {panels.map((panel, index) => (
            <div key={panel.id} className="m-0 p-0">
              <MangaPanel
                panel={panel}
                index={index}
                totalPanels={panels.length}
              />

              {index < panels.length - 1 && <SceneFadeBridge />}
            </div>
          ))}
        </section>

        <ChapterEnd />
      </motion.div>
    </main>
  )
}

function SceneFadeBridge() {
  return (
    <div className="relative h-[14svh] w-full overflow-hidden bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.18),transparent_45%),linear-gradient(to_bottom,rgba(0,0,0,0.15),rgba(0,0,0,1),rgba(0,0,0,0.15))]" />

      <motion.div
        className="absolute left-1/2 top-1/2 h-px w-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-fuchsia-200/40 to-transparent blur-[1px]"
        animate={{
          opacity: [0.15, 0.65, 0.15],
          scaleX: [0.7, 1, 0.7],
        }}
        transition={{
          duration: 2.8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-300/10 blur-2xl"
        animate={{
          scale: [0.8, 1.25, 0.8],
          opacity: [0.15, 0.4, 0.15],
        }}
        transition={{
          duration: 3.2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  )
}