import { ArrowRight } from 'lucide-react'
import { Link } from '@/components/Link'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { useLocale } from '@/hooks/useLocale'
import { useSeo } from '@/hooks/useSeo'

export function AtelierPage() {
  const { t } = useLocale()
  useSeo({ title: `${t('atelier.eyebrow')} — Maison Élan`, description: t('atelier.intro'), path: '/atelier', image: './images/atelier.webp' })

  const process = [
    { title: t('atelier.process_a_title'), text: t('atelier.process_a_text'), image: './images/editorial-scarf.webp' },
    { title: t('atelier.process_b_title'), text: t('atelier.process_b_text'), image: './images/lifestyle-geometric.webp' },
    { title: t('atelier.process_c_title'), text: t('atelier.process_c_text'), image: './images/lifestyle-yellow.webp' },
    { title: t('atelier.process_d_title'), text: t('atelier.process_d_text'), image: './images/atelier.webp' },
  ]
  const values = [
    { title: t('atelier.value_a_title'), text: t('atelier.value_a_text') },
    { title: t('atelier.value_b_title'), text: t('atelier.value_b_text') },
    { title: t('atelier.value_c_title'), text: t('atelier.value_c_text') },
  ]

  return (
    <div>
      <section className="relative overflow-hidden bg-sand">
        <div className="mx-auto grid max-w-[1600px] lg:grid-cols-[1.05fr_.95fr]">
          <div className="flex flex-col justify-center px-5 py-16 sm:px-8 lg:px-10 lg:py-24 xl:px-16">
            <Reveal>
              <p className="eyebrow">{t('atelier.eyebrow')}</p>
              <h1 className="mt-7 max-w-2xl font-display text-[clamp(4rem,8vw,8rem)] leading-[0.86] tracking-[-0.045em] text-ink">
                {t('atelier.title').split('/').map((line, index) => (
                  <span key={line} className="block">{index === 1 ? <em className="font-light italic text-wine">{line.trim()}</em> : line.trim()}</span>
                ))}
              </h1>
              <p className="mt-8 max-w-lg text-[14px] leading-7 text-ink/58">{t('atelier.intro')}</p>
              <p className="mt-8 text-[9px] uppercase tracking-[0.2em] text-ink/50">{t('atelier.hero_meta')}</p>
            </Reveal>
          </div>
          <Reveal className="relative min-h-[480px] lg:min-h-[720px]" delay={100}>
            <img src="./images/gift.webp" alt="A silk scarf arranged with its signature gift packaging" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 right-6 text-[9px] uppercase tracking-[0.16em] text-parchment/75">{t('atelier.image_caption')}</p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow={t('atelier.story_eyebrow')} title={t('atelier.story_title')} titleClassName="text-5xl sm:text-6xl" />
            <div className="mt-10 aspect-[4/5] overflow-hidden lg:mt-16">
              <img src="./images/atelier.webp" alt="Hands finishing the rolled edge of a silk scarf" className="h-full w-full object-cover" loading="lazy" />
            </div>
          </Reveal>
          <Reveal delay={100} className="lg:pt-16">
            <div className="space-y-7 text-[14px] leading-8 text-ink/62">
              <p><span className="float-left mr-3 mt-2 font-display text-6xl leading-[0.72] text-wine">{localizeFirst(t('atelier.story_p1'))}</span>{localizeRest(t('atelier.story_p1'))}</p>
              <p>{t('atelier.story_p2')}</p>
              <p>{t('atelier.story_p3')}</p>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-y-8 border-t border-ink/15 pt-8 sm:grid-cols-4">
              {[
                { value: '16', label: t('atelier.numbers_a') },
                { value: '150', label: t('atelier.numbers_b') },
                { value: '2', label: t('atelier.numbers_c') },
                { value: '90', label: t('atelier.numbers_d') },
              ].map((item) => (
                <div key={item.label}>
                  <p className="font-display text-4xl text-ink">{item.value}</p>
                  <p className="mt-2 text-[8px] uppercase tracking-[0.14em] text-ink/52">{item.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink text-parchment">
        <div className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-[.45fr_1fr] lg:items-end">
            <Reveal>
              <p className="eyebrow !text-parchment/45 before:!bg-parchment/40">{t('atelier.process_eyebrow')}</p>
              <h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl">{t('atelier.process_title')}</h2>
            </Reveal>
            <Reveal delay={80}>
              <p className="max-w-lg text-[13px] leading-7 text-parchment/50 lg:ml-auto">{t('atelier.intro')}</p>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <Reveal key={step.title} delay={index * 80}>
                <div className="group">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img src={step.image} alt="" className="h-full w-full object-cover opacity-75 grayscale-[35%] transition duration-700 group-hover:scale-105 group-hover:grayscale-0" loading="lazy" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl text-parchment/90">{step.title}</h3>
                  <p className="mt-2 text-[11px] leading-6 text-parchment/45">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#e9dfd2]">
        <div className="mx-auto max-w-[1600px] px-5 py-20 text-center sm:px-8 lg:px-10 lg:py-28">
          <Reveal>
            <p className="mx-auto max-w-4xl font-display text-3xl leading-snug text-ink sm:text-5xl">“{t('atelier.quote')}”</p>
            <p className="mt-6 text-[9px] uppercase tracking-[0.18em] text-ink/55">{t('atelier.quote_by')}</p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <Reveal>
          <SectionHeading eyebrow={t('atelier.values_eyebrow')} title={t('atelier.values_title')} align="center" />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {values.map((value, index) => (
            <Reveal key={value.title} delay={index * 80}>
              <div className="h-full border border-ink/10 bg-sand/35 p-7 lg:p-9">
                <span className="font-display text-4xl text-wine/70">0{index + 1}</span>
                <h3 className="mt-7 font-display text-2xl">{value.title}</h3>
                <p className="mt-3 text-[12px] leading-6 text-ink/55">{value.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-16 text-center">
          <Link to="/shop" className="inline-flex h-13 items-center gap-3 rounded-full bg-ink px-9 text-[10px] font-semibold uppercase tracking-[0.18em] text-parchment transition hover:bg-wine">
            {t('atelier.cta')} <ArrowRight size={14} />
          </Link>
        </Reveal>
      </section>
    </div>
  )
}

function localizeFirst(text: string) {
  return Array.from(text)[0] ?? ''
}
function localizeRest(text: string) {
  return Array.from(text).slice(1).join('')
}
