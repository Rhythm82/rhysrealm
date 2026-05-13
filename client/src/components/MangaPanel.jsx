import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PetalStorm } from "./PetalStorm";

export function MangaPanel({ panel, index, totalPanels }) {
  const ref = useRef(null);
  const progressLabel =
    panel.progressLabel || `Panel ${index + 1} / ${totalPanels}`;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-2.5%", "2.5%"]);

  return (
    <section
      ref={ref}
      id={panel.id}
      className="relative h-screen w-screen overflow-hidden bg-black"
    >
      <motion.img
        src={panel.image}
        alt={panel.title}
        className="absolute inset-0 h-full w-full object-cover object-center"
        style={{ y }}
        initial={{ opacity: 0, scale: 1.06, filter: "blur(12px)" }}
        whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        viewport={{ once: false, amount: 0.45 }}
        transition={{ duration: 1.1, ease: "easeOut" }}
      />

      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,transparent_68%,rgba(0,0,0,0.18)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-32 bg-gradient-to-b from-transparent to-black/70" />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-24 bg-gradient-to-t from-transparent to-black/50" />

      <DreamyLight />
      <PetalStorm dense={index >= 4} subtle />

      <motion.div
        className="absolute right-4 top-4 z-40 rounded-full border border-white/10 bg-black/20 px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-white/60 backdrop-blur-sm"
        initial={{ opacity: 0, y: -8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.45 }}
        transition={{ duration: 0.45, delay: 0.1 }}
      >
        {progressLabel}
      </motion.div>

      <motion.div
        className="absolute bottom-2 left-3 z-20 max-w-[270px] rounded-2xl border border-white/25 bg-white/[0.000] px-3.5 py-2.5 text-white shadow-[0_0_18px_rgba(255,255,255,0.10)] backdrop-blur-[1px] backdrop-saturate-150 sm:max-w-[260px]"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.6 }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        <div className="mb-1 flex items-center gap-2">
          <span className="h-px w-7 bg-pink-200/60" />
          <p className="text-[8px] font-bold uppercase tracking-[0.28em] text-white/70">
            Chapter 1
          </p>
        </div>
        <h2 className="bg-gradient-to-r from-cyan-100 via-pink-200 to-purple-200 bg-clip-text text-lg font-black leading-tight text-transparent md:text-2xl">
          {panel.title}
        </h2>
        {panel.subtitle && (
          <p className="mt-1 text-[10px] leading-relaxed text-white/75 md:text-xs">
            {panel.subtitle}
          </p>
        )}
      </motion.div>
    </section>
  );
}

function DreamyLight() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
      <motion.div
        className="absolute -left-24 top-1/4 h-64 w-64 rounded-full bg-fuchsia-300/8 blur-3xl"
        animate={{ opacity: [0.04, 0.14, 0.04], scale: [0.96, 1.12, 0.96] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-24 bottom-1/4 h-64 w-64 rounded-full bg-cyan-200/8 blur-3xl"
        animate={{ opacity: [0.04, 0.12, 0.04], scale: [1, 1.14, 1] }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      />
      <motion.div
        className="absolute left-[-18%] top-[-20%] h-[140%] w-12 rotate-12 bg-gradient-to-b from-transparent via-white/8 to-transparent blur-sm"
        animate={{ x: ["0vw", "130vw"], opacity: [0, 0.18, 0] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          repeatDelay: 2,
        }}
      />
    </div>
  );
}
