import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Clock, MapPin, Navigation, Send, ShieldCheck } from 'lucide-react'
import { CLUB, FORM_ENDPOINT, SCHEDULE } from '../data'
import { Reveal, RippleButton, SectionHead } from './ui'

const GROUPS = ['École de water-polo (7 – 11 ans)', 'Jeunes (12 – 17 ans)', 'Seniors compétition', 'Loisirs mixte (18 ans et +)']
const LEVELS = ['Je nage 25 m sans aide', 'Je nage 50 m et plus', 'J’ai déjà joué au water-polo']

const field =
  'peer w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 pb-2.5 pt-6 text-white outline-none transition placeholder:text-transparent hover:border-white/20 focus:border-neon focus:bg-white/[0.07] focus:ring-4 focus:ring-neon/10 aria-[invalid=true]:border-rose-400'
const label =
  'pointer-events-none absolute left-4 top-2 text-xs font-medium text-white/55 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-neon'

function Field({ id, label: l, error, ...props }) {
  return (
    <div>
      <div className="relative">
        <input id={id} name={id} placeholder={l} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} className={field} {...props} />
        <label htmlFor={id} className={label}>
          {l}
        </label>
      </div>
      {error && (
        <p id={`${id}-err`} className="mt-1.5 pl-1 text-xs text-rose-300">
          {error}
        </p>
      )}
    </div>
  )
}

function validate(d) {
  const e = {}
  if (!d.prenom?.trim()) e.prenom = 'Indiquez un prénom.'
  if (!d.nom?.trim()) e.nom = 'Indiquez un nom.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email || '')) e.email = 'Adresse e-mail incomplète.'
  if (!d.groupe) e.groupe = 'Choisissez un groupe.'
  if (!d.niveau) e.niveau = 'Choisissez un niveau.'
  return e
}

export default function Join() {
  const [errors, setErrors] = useState({})
  const [state, setState] = useState('idle') // idle | sending | sent | mail | error
  const [groupe, setGroupe] = useState('')
  const [niveau, setNiveau] = useState('')

  async function onSubmit(ev) {
    ev.preventDefault()
    const data = Object.fromEntries(new FormData(ev.currentTarget))
    data.groupe = groupe
    data.niveau = niveau
    const e = validate(data)
    setErrors(e)
    if (Object.keys(e).length) {
      document.getElementById(Object.keys(e)[0])?.focus()
      return
    }
    if (!FORM_ENDPOINT) {
      const body = `Bonjour,%0D%0A%0D%0AJe souhaite une séance d'essai gratuite.%0D%0A%0D%0ANom : ${encodeURIComponent(
        `${data.prenom} ${data.nom}`,
      )}%0D%0AGroupe : ${encodeURIComponent(data.groupe)}%0D%0ANiveau : ${encodeURIComponent(data.niveau)}%0D%0ATéléphone : ${encodeURIComponent(
        data.tel || '-',
      )}%0D%0A%0D%0A${encodeURIComponent(data.message || '')}`
      window.location.href = `mailto:${CLUB.email}?subject=${encodeURIComponent('Essai gratuit – ' + data.groupe)}&body=${body}`
      setState('mail')
      return
    }
    try {
      setState('sending')
      const r = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      setState(r.ok ? 'sent' : 'error')
    } catch {
      setState('error')
    }
  }

  const Chips = ({ id, legend, options, value, onChange }) => (
    <fieldset>
      <legend className="mb-2.5 pl-1 text-sm font-medium text-white/75">{legend}</legend>
      <div className="flex flex-wrap gap-2" id={id} tabIndex={-1}>
        {options.map((o) => (
          <label
            key={o}
            className={`relative inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-sm transition hover:-translate-y-px has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-neon ${
              value === o ? 'border-neon bg-neon/15 text-white' : 'border-white/12 bg-white/[0.03] text-white/70 hover:border-white/30'
            }`}
          >
            <input type="radio" name={id} value={o} checked={value === o} onChange={() => onChange(o)} className="sr-only" />
            {o}
          </label>
        ))}
      </div>
      {errors[id] && <p className="mt-1.5 pl-1 text-xs text-rose-300">{errors[id]}</p>}
    </fieldset>
  )

  return (
    <section id="rejoindre" aria-labelledby="rejoindre-title" className="relative overflow-hidden py-20 md:py-28">
      <div className="pointer-events-none absolute -left-40 top-20 h-[30rem] w-[30rem] rounded-full bg-pool/15 blur-[120px]" />
      <div className="wrap relative">
        <SectionHead id="rejoindre-title" index="05" eyebrow="Infos / Rejoindre" title="Ta première séance" accent="est offerte.">
          Remplis le formulaire : un entraîneur te propose un créneau dans la semaine. Viens avec un maillot, un bonnet
          et une serviette, le club prête le reste.
        </SectionHead>

        <div className="mt-14 grid gap-4 lg:grid-cols-[1.25fr_1fr]">
          <Reveal className="glass spot rounded-3xl p-5 sm:p-8">
            <AnimatePresence mode="wait">
              {state === 'sent' || state === 'mail' ? (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[28rem] flex-col items-center justify-center text-center"
                  role="status"
                >
                  <CheckCircle2 size={56} className="text-neon" />
                  <p className="display mt-6 text-5xl">{state === 'sent' ? 'Demande envoyée' : 'Message prêt'}</p>
                  <p className="mt-3 max-w-sm text-white/70">
                    {state === 'sent'
                      ? 'Un entraîneur te répond sous 48 heures avec un créneau d’essai.'
                      : `Ta messagerie s’est ouverte avec la demande remplie. Envoie-la à ${CLUB.email} pour réserver ton essai.`}
                  </p>
                  <button
                    type="button"
                    onClick={() => setState('idle')}
                    className="mt-8 min-h-11 text-sm text-white/60 underline underline-offset-4 transition hover:text-neon"
                  >
                    Faire une autre demande
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" noValidate onSubmit={onSubmit} className="grid gap-5" exit={{ opacity: 0 }}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field id="prenom" label="Prénom" autoComplete="given-name" error={errors.prenom} />
                    <Field id="nom" label="Nom" autoComplete="family-name" error={errors.nom} />
                    <Field id="email" type="email" label="E-mail" autoComplete="email" error={errors.email} />
                    <Field id="tel" type="tel" label="Téléphone (facultatif)" autoComplete="tel" />
                  </div>
                  <Chips id="groupe" legend="Pour quel groupe ?" options={GROUPS} value={groupe} onChange={setGroupe} />
                  <Chips id="niveau" legend="Ton niveau de nage" options={LEVELS} value={niveau} onChange={setNiveau} />
                  <div className="relative">
                    <textarea id="message" name="message" rows={3} placeholder="Un mot pour l’entraîneur" className={`${field} resize-none`} />
                    <label htmlFor="message" className={label}>
                      Un mot pour l’entraîneur (facultatif)
                    </label>
                  </div>
                  <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="flex items-center gap-2 text-xs text-white/50">
                      <ShieldCheck size={15} /> Tes données servent seulement à organiser l’essai.
                    </p>
                    <RippleButton as="button" type="submit" disabled={state === 'sending'} className="w-full sm:w-auto">
                      <Send size={16} /> {state === 'sending' ? 'Envoi…' : 'Demander mon essai'}
                    </RippleButton>
                  </div>
                  {state === 'error' && (
                    <p className="text-sm text-rose-300" role="alert">
                      L’envoi n’a pas abouti. Réessaie, ou écris-nous à {CLUB.email}.
                    </p>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>

          <div className="grid gap-4">
            <Reveal delay={0.08} className="glass spot rounded-3xl p-6 sm:p-8">
              <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-neon">
                <Clock size={15} /> Horaires d’entraînement
              </h3>
              <dl className="mt-5 divide-y divide-white/10">
                {SCHEDULE.map((s) => (
                  <div key={s.group} className="grid gap-1 py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-4">
                    <dt className="font-semibold">{s.group}</dt>
                    <dd className="text-sm leading-relaxed text-white/65">
                      {s.slots.map((x) => (
                        <span key={x} className="block">
                          {x}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.14} className="glass spot relative overflow-hidden rounded-3xl p-6 sm:p-8">
              <div className="caustics slow opacity-60" />
              <h3 className="relative flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-neon">
                <MapPin size={15} /> Où nous trouver
              </h3>
              <p className="display relative mt-4 text-4xl">{CLUB.pool}</p>
              <p className="relative mt-2 text-white/65">{CLUB.area}, {CLUB.region}</p>
              <RippleButton href={CLUB.mapUrl} target="_blank" rel="noreferrer" variant="ghost" className="relative mt-6">
                <Navigation size={16} /> Voir sur la carte
              </RippleButton>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
