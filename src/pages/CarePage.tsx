import { Mail, Package, RefreshCw, Sparkles } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { useLocale } from '@/hooks/useLocale'
import { useSeo } from '@/hooks/useSeo'

export function CarePage() {
  const { t } = useLocale()
  useSeo({ title: `${t('care.eyebrow')} — Maison Élan`, description: t('care.intro'), path: '/care', image: './images/gift.webp' })

  const sections = [
    { icon: Sparkles, title: t('care.silk_title'), p1: t('care.silk_p1'), p2: t('care.silk_p2') },
    { icon: Package, title: t('care.shipping_title'), p1: t('care.shipping_p1'), p2: t('care.shipping_p2') },
    { icon: RefreshCw, title: t('care.returns_title'), p1: t('care.returns_p1') },
    { icon: Mail, title: t('care.contact_title'), p1: t('care.contact_p1') },
  ]
  const faqs = [
    [t('care.faq_a_q'), t('care.faq_a_a')],
    [t('care.faq_b_q'), t('care.faq_b_a')],
    [t('care.faq_c_q'), t('care.faq_c_a')],
    [t('care.faq_d_q'), t('care.faq_d_a')],
  ]

  return (
    <div>
      <section className="bg-sand/40">
        <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
          <Reveal>
            <p className="eyebrow">{t('care.eyebrow')}</p>
            <div className="mt-7 grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
              <h1 className="font-display text-[clamp(4rem,8vw,7.5rem)] leading-[0.86] tracking-[-0.045em]">{t('care.title')}</h1>
              <p className="max-w-md text-[14px] leading-7 text-ink/55">{t('care.intro')}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1300px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        <div className="grid gap-5 md:grid-cols-2">
          {sections.map((section, index) => {
            const Icon = section.icon
            return (
              <Reveal key={section.title} delay={index * 60}>
                <article className="h-full border border-ink/10 bg-parchment p-7 sm:p-9">
                  <Icon size={22} strokeWidth={1.2} className="text-wine" />
                  <h2 className="mt-6 font-display text-3xl">{section.title}</h2>
                  <p className="mt-4 text-[13px] leading-7 text-ink/60">{section.p1}</p>
                  {section.p2 && <p className="mt-3 text-[13px] leading-7 text-ink/60">{section.p2}</p>}
                  {index === 3 && <a href="mailto:bonjour@maisonelan.com" className="mt-6 inline-flex text-[9px] font-semibold uppercase tracking-[0.16em] text-wine hover:underline">{t('care.contact_cta')} →</a>}
                </article>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-20 grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-16">
          <Reveal>
            <SectionHeading eyebrow="FAQ" title={t('care.faq_title')} />
            <div className="mt-8 aspect-[4/5] overflow-hidden">
              <img src="./images/gift.webp" alt="Silk scarf presented with Maison Élan gift packaging" className="h-full w-full object-cover" loading="lazy" />
            </div>
          </Reveal>
          <Reveal delay={80} className="lg:pt-10">
            <div className="divide-y divide-ink/12 border-y border-ink/12">
              {faqs.map(([question, answer]) => (
                <details key={question} className="group py-6">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-5">
                    <span className="font-display text-2xl leading-tight">{question}</span>
                    <span className="text-xl font-light text-ink/52 group-open:hidden">+</span><span className="hidden text-xl font-light text-ink/52 group-open:block">−</span>
                  </summary>
                  <p className="mt-4 max-w-2xl text-[13px] leading-7 text-ink/55">{answer}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
