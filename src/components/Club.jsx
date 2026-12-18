import { motion } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import { TEAMS, VALUES } from '../data'
import { Reveal, SectionHead } from './ui'


export function Club() {
  return (
    <section id="club" aria-labelledby="club-title" className="relative overflow-hidden py-20 md:py-28">
      <div className="caustics slow opacity-50" />
      <div className="wrap relative grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <SectionHead id="club-title" index="01" eyebrow="Le Club" title="Un bassin," accent="une ville.">
            À Harnes, le water-polo se joue à la piscine Marius-Leclercq. Le Sport Nautique de Harnes y prépare trois
            équipes qui défendent les couleurs de la ville cette saison : la Nationale 1 masculine, la Nationale 3 et les U14.
          </SectionHead>
          <Reveal delay={0.15}>
            <p className="display mt-12 text-[clamp(2rem,4.2vw,3.4rem)] leading-[0.95] text-white/90">
              Ici, personne ne <span className="text-neon">touche le fond</span>. Ni pendant le match, ni après.
            </p>
          </Reveal>
        </div>

        <ol className="grid gap-4 self-end">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <li className="glass spot group flex gap-5 rounded-3xl p-6 transition duration-500 hover:-translate-y-0.5 hover:border-neon/30 md:p-7">
                <span className="display text-5xl text-neon/80 transition group-hover:text-neon">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <span className="block text-lg font-semibold">{v.title}</span>
                  <span className="mt-1.5 block leading-relaxed text-white/65">{v.text}</span>
                </span>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Teams() {
  return (
    <section id="equipes" aria-labelledby="equipes-title" className="relative py-20 md:py-28">
      <div className="wrap">
        <SectionHead id="equipes-title" index="02" eyebrow="Les équipes" title="Une ligne d’eau" accent="pour chacun.">
          Trois équipes en championnat cette saison, de la deuxième division nationale au championnat régional des moins de 14 ans.
        </SectionHead>

        <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {TEAMS.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.1} className="h-full">
              <motion.a
                href={t.id === 'debuter' ? '#rejoindre' : '#matchs'}
                whileHover="hover"
                className="glass spot group relative flex h-full flex-col overflow-hidden rounded-3xl transition duration-500 hover:-translate-y-0.5 hover:border-neon/40 hover:shadow-[0_30px_80px_-30px_rgba(0,229,255,.45)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <motion.div
                    className="h-full w-full"
                    variants={{ hover: { scale: 1.04 } }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <img
                      src={t.photo}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover saturate-[.85]"
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06182b] via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-abyss/75 px-3 py-1.5 text-xs font-semibold backdrop-blur-md">{t.tag}</span>
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <h3 className="display text-[2.15rem]">{t.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/70">{t.text}</p>
                  <ul className="mt-5 space-y-2 text-sm text-white/80">
                    {t.points.map((p) => (
                      <li key={p} className="flex items-center gap-2.5">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-neon/15 text-neon">
                          <Check size={12} strokeWidth={3} />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-semibold text-neon">
                    {t.id === 'debuter' ? 'Contacter le club' : 'Voir le calendrier'}
                    <ArrowUpRight size={16} className="transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
