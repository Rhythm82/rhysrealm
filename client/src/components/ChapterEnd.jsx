import { motion } from 'framer-motion'
import { FogOverlay } from './FogOverlay'
import { PetalStorm } from './PetalStorm'

export function ChapterEnd() {
  const handleChapterTwo = () => {
    console.log('Chapter 2 coming soon')
    window.alert('Chapter 2 coming soon')
  }

  return (
    <section className="relative isolate grid min-h-[88svh] place-items-center overflow-hidden bg-[#05030b] px-5 py-14 text-center text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(168,85,247,0.26),transparent_30%),radial-gradient(circle_at_18%_78%,rgba(34,211,238,0.14),transparent_32%),radial-gradient(circle_at_82%_72%,rgba(244,114,182,0.14),transparent_30%),#05030b]" />
      <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-fuchsia-200/55 to-transparent" />
      <PetalStorm dense subtle />
      <FogOverlay intensity="soft" />

      <motion.div
        className="relative z-20 mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/[0.07] px-6 py-9 shadow-[0_0_46px_rgba(168,85,247,0.26)] backdrop-blur-xl sm:px-10 sm:py-11"
        initial={{ opacity: 0, y: 42, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >

        <p className="mb-4 text-xs font-black uppercase tracking-[0.42em] text-fuchsia-100/70">
          chapter complete
        </p>
        <h2 className="bg-gradient-to-r from-fuchsia-200 via-pink-200 to-cyan-200 bg-clip-text text-4xl font-black tracking-normal text-transparent drop-shadow-[0_0_22px_rgba(217,70,239,0.45)] sm:text-6xl lg:text-7xl">
          Chapter 1 End
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/74 sm:text-lg">
          The gate opened. The realm answered. And somewhere beyond the garden... someone smiled.
        </p>

        <motion.p
          className="mx-auto mt-8 max-w-xl bg-gradient-to-r from-cyan-100 via-white to-fuchsia-100 bg-clip-text text-2xl font-black uppercase tracking-[0.18em] text-transparent drop-shadow-[0_0_20px_rgba(34,211,238,0.5)] sm:text-4xl"
          animate={{ opacity: [0.72, 1, 0.72], filter: ['brightness(1)', 'brightness(1.4)', 'brightness(1)'] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          The hunt begins.
        </motion.p>

        <motion.button
          type="button"
          onClick={handleChapterTwo}
          className="group relative mt-10 overflow-hidden rounded-full border border-fuchsia-200/30 bg-white px-7 py-4 text-sm font-black uppercase tracking-[0.18em] text-slate-950 shadow-[0_0_42px_rgba(217,70,239,0.42)]"
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          <span className="absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-fuchsia-200/80 to-transparent transition-transform duration-700 group-hover:translate-x-[120%]" />
          <span className="relative">Chapter 2 Coming Soon</span>
        </motion.button>
      </motion.div>
    </section>
  )
}
