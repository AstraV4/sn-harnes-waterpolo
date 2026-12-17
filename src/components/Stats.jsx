import { STATS } from '../data'
import { Counter, Reveal } from './ui'

export default function Stats() {
  return (
    <section id="chiffres" aria-labelledby="chiffres-title" className="relative pb-16 pt-6 md:pb-20 md:pt-10">
      <h2 id="chiffres-title" className="sr-only">
        Le club en chiffres
      </h2>
      <div className="wrap grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="glass spot group relative h-full overflow-hidden rounded-3xl p-5 transition duration-500 hover:-translate-y-0.5 hover:border-neon/30 md:p-8">
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-neon/10 blur-2xl transition duration-700 group-hover:bg-neon/25" />
              <p className="display text-[clamp(3.5rem,9vw,6.5rem)] text-white">
                {s.text ?? <Counter to={s.value} />}
              </p>
              <p className="mt-3 text-sm font-semibold text-white md:text-base">{s.label}</p>
              <p className="mt-1 text-xs text-white/55 md:text-sm">{s.note}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
