import { ArrowUpRight } from 'lucide-react'
import { Link } from '@/components/Link'
import { Reveal } from '@/components/Reveal'
import { useLocale } from '@/hooks/useLocale'
import { useSeo } from '@/hooks/useSeo'
import { journalArticles } from '@/data/journal'
import { localize } from '@/lib/utils'

export function JournalPage() {
  const { t, locale } = useLocale()
  useSeo({ title: `${t('journal.eyebrow')} — Maison Élan`, description: t('journal.intro'), path: '/journal', image: journalArticles[0].image })
  const [featured, ...rest] = journalArticles

  return (
    <div>
      <section className="border-b border-ink/10 bg-sand/35">
        <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
          <Reveal>
            <p className="eyebrow">{t('journal.eyebrow')}</p>
            <div className="mt-7 grid gap-8 lg:grid-cols-[1.35fr_.65fr] lg:items-end">
              <h1 className="max-w-4xl font-display text-[clamp(3.8rem,8vw,8rem)] leading-[0.88] tracking-[-0.045em] text-ink">{t('journal.title')}</h1>
              <p className="max-w-md text-[14px] leading-7 text-ink/55">{t('journal.intro')}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
        <Reveal>
          <Link to={`/journal/${featured.slug}`} className="group grid gap-7 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
            <div className="aspect-[16/10] overflow-hidden">
              <img src={featured.image} alt={localize(featured.title, locale)} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            </div>
            <div className="lg:px-6 xl:px-12">
              <p className="eyebrow">{localize(featured.category, locale)} · {localize(featured.readTime, locale)}</p>
              <h2 className="mt-5 font-display text-4xl leading-[0.98] transition-colors group-hover:text-wine sm:text-5xl xl:text-6xl">{localize(featured.title, locale)}</h2>
              <p className="mt-5 max-w-lg text-[13px] leading-7 text-ink/55">{localize(featured.excerpt, locale)}</p>
              <div className="mt-8 flex items-center justify-between gap-4 border-t border-ink/15 pt-4">
                <span className="text-[9px] uppercase tracking-[0.14em] text-ink/52">{localize(featured.date, locale)}</span>
                <span className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-ink/60">{t('common.read_story')} <ArrowUpRight size={14} /></span>
              </div>
            </div>
          </Link>
        </Reveal>

        <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((article, index) => (
            <Reveal key={article.slug} delay={index * 80}>
              <Link to={`/journal/${article.slug}`} className="group block">
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={article.image} alt={localize(article.title, locale)} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" loading="lazy" />
                </div>
                <div className="pt-5">
                  <p className="eyebrow">{localize(article.category, locale)} · {localize(article.readTime, locale)}</p>
                  <h3 className="mt-3 font-display text-3xl leading-tight transition-colors group-hover:text-wine">{localize(article.title, locale)}</h3>
                  <p className="mt-3 text-[12px] leading-6 text-ink/50">{localize(article.excerpt, locale)}</p>
                  <p className="mt-5 text-[8px] uppercase tracking-[0.14em] text-ink/55">{localize(article.date, locale)}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}
