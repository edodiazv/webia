import { motion } from 'framer-motion'
import { BrainCircuit, Cpu, MessageSquareText } from 'lucide-react'

const features = [
  {
    title: 'Machine Learning',
    description: 'Modelos que aprenden de datos históricos para mejorar predicciones sin programación explícita.',
    icon: BrainCircuit,
  },
  {
    title: 'Redes Neuronales',
    description: 'Arquitecturas inspiradas en el cerebro humano para resolver tareas complejas de visión y lenguaje.',
    icon: Cpu,
  },
  {
    title: 'Procesamiento de Lenguaje Natural',
    description: 'Sistemas capaces de comprender, resumir y generar texto con contexto conversacional.',
    icon: MessageSquareText,
  },
]

const MotionArticle = motion.article

function Features() {
  return (
    <section id="features" className="scroll-mt-24 py-12 sm:py-16">
      <h2 className="text-center text-3xl font-bold sm:text-4xl">Características clave</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {features.map((feature, index) => {
          const IconComponent = feature.icon

          return (
            <MotionArticle
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="rounded-2xl border border-violet-300/30 bg-white/75 p-6 backdrop-blur dark:border-cyan-300/20 dark:bg-slate-900/45"
            >
              <IconComponent className="text-cyan-500" size={30} />
              <h3 className="mt-4 text-xl font-semibold">{feature.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{feature.description}</p>
            </MotionArticle>
          )
        })}
      </div>
    </section>
  )
}

export default Features
