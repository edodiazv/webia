import { motion } from 'framer-motion'
import { Landmark, Palette, Stethoscope } from 'lucide-react'

const cases = [
  {
    title: 'Medicina',
    description: 'Diagnósticos asistidos por IA para detectar patrones clínicos tempranos y personalizar tratamientos.',
    icon: Stethoscope,
  },
  {
    title: 'Finanzas',
    description: 'Análisis de riesgo, detección de fraude y automatización de decisiones en tiempo real.',
    icon: Landmark,
  },
  {
    title: 'Arte',
    description: 'Generación de conceptos visuales y música con modelos creativos entrenados en estilos diversos.',
    icon: Palette,
  },
]

const MotionArticle = motion.article

function UseCases() {
  return (
    <section id="use-cases" className="scroll-mt-24 py-12 sm:py-16">
      <h2 className="text-center text-3xl font-bold sm:text-4xl">Casos de uso</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {cases.map((item, index) => {
          const IconComponent = item.icon

          return (
            <MotionArticle
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group rounded-2xl border border-cyan-300/25 bg-gradient-to-br from-white/70 to-violet-100/40 p-6 backdrop-blur transition hover:-translate-y-1 hover:shadow-[0_0_32px_rgba(139,92,246,0.35)] dark:from-slate-900/50 dark:to-violet-900/15"
            >
              <IconComponent className="text-violet-500 transition group-hover:text-cyan-400" size={30} />
              <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{item.description}</p>
            </MotionArticle>
          )
        })}
      </div>
    </section>
  )
}

export default UseCases
