import { motion } from 'framer-motion'

const MotionDiv = motion.div

function Hero() {
  return (
    <section id="hero" className="scroll-mt-24 py-20 sm:py-24">
      <MotionDiv
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl border border-white/15 bg-white/60 p-8 text-center shadow-[0_0_60px_rgba(34,211,238,0.18)] backdrop-blur-xl dark:bg-slate-900/45 sm:p-12"
      >
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-cyan-500">Future Powered</p>
        <h1 className="mx-auto max-w-3xl text-4xl font-black leading-tight text-slate-900 dark:text-white sm:text-6xl">
          Inteligencia Artificial para transformar ideas en impacto real
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base text-slate-700 dark:text-slate-300 sm:text-lg">
          Explora cómo la IA moderna impulsa decisiones más inteligentes, productos más humanos y experiencias más rápidas.
        </p>
        <a href="#features" className="mt-8 inline-block rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.02]">
          Descubrir soluciones de IA
        </a>
      </MotionDiv>
    </section>
  )
}

export default Hero
