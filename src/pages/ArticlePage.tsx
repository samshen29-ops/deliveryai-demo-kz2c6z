import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from '@/components/Link'
import { Reveal } from '@/components/Reveal'
import { getArticle, journalArticles } from '@/data/journal'
import { useLocale } from '@/hooks/useLocale'
import { useSeo } from '@/hooks/useSeo'
import { localize } from '@/lib/utils'
import { NotFoundPage } from '@/pages/NotFoundPage'

export function ArticlePage({ slug }: { slug: string }) {
  const { t, locale } = useLocale()
  const article = getArticle(slug)
  useSeo({
    title: article ? `${localize(article.title, locale)} — Maison Élan Journal` : 'Story not found — Maison Élan',
    description: article ? localize(article.excerpt, locale) : '',
    path: `/journal/${slug}`,
    image: article?.image,
    type: 'article',
  })

  if (!article) return <NotFoundPage />
  const currentIndex = journalArticles.findIndex((item) => item.slug === article.slug)
  const next = journalArticles[(currentIndex + 1) % journalArticles.length]

  return (
    <article>
      <div className="mx-auto max-w-[1600px] px-5 pt-8 sm:px-8 lg:px-10">
        <Link to="/journal" className="inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-ink/55 transition hover:text-ink"><ArrowLeft size={13} /> {t('journal.back')}</Link>
      </div>

      <header className="mx-auto max-w-5xl px-5 pb-12 pt-12 text-center sm:px-8 lg:pb-16 lg:pt-20">
        <Reveal>
          <p className="eyebrow justify-center">{localize(article.category, locale)} · {localize(article.readTime, locale)}</p>
          <h1 className="mt-7 font-display text-[clamp(3.4rem,7vw,7rem)] leading-[0.9] tracking-[-0.045em] text-ink">{localize(article.title, locale)}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-7 text-ink/55">{localize(article.excerpt, locale)}</p>
          <p className="mt-7 text-[9px] uppercase tracking-[0.16em] text-ink/50">{localize(article.date, locale)}</p>
        </Reveal>
      </header>

      <Reveal className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="aspect-[16/9] max-h-[760px] overflow-hidden">
          <img src={article.image} alt={localize(article.title, locale)} className="h-full w-full object-cover" />
        </div>
      </Reveal>

      <div className="mx-auto grid max-w-5xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[.28fr_.72fr] lg:py-20">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-[8px] font-semibold uppercase tracking-[0.18em] text-ink/55">Maison Élan Journal</p>
          <p className="mt-3 text-[10px] leading-5 text-ink/55">N° {String(currentIndex + 1).padStart(2, '0')}</p>
          <p className="mt-8 text-[9px] uppercase tracking-[0.14em] text-ink/50">{t('journal.share')}</p>
          <p className="mt-2 text-[10px] text-ink/55">Instagram · Pinterest</p>
        </aside>
        <div>
          <div className="space-y-7">
            {article.paragraphs.map((paragraph, index) => (
              <Reveal key={index} delay={index * 50}>
                <p className="text-[15px] leading-8 text-ink/68">
                  {index === 0 ? (
                    <>
                      <span className="float-left mr-3 mt-2 font-display text-7xl leading-[0.7] text-wine">{Array.from(localize(paragraph, locale))[0]}</span>
                      {Array.from(localize(paragraph, locale)).slice(1).join('')}
                    </>
                  ) : localize(paragraph, locale)}
                </p>
              </Reveal>
            ))}
          </div>
          <Reveal className="my-12 border-y border-ink/15 py-10 text-center">
            <p className="font-display text-3xl leading-snug text-ink sm:text-4xl">“{localize(article.quote, locale)}”</p>
            <p className="mt-5 text-[9px] uppercase tracking-[0.16em] text-ink/50">{localize(article.quoteBy, locale)}</p>
          </Reveal>
          <Link to={`/journal/${next.slug}`} className="group flex items-center justify-between gap-6 border border-ink/12 p-6 transition hover:border-ink/30 sm:p-8">
            <div>
              <p className="text-[8px] font-semibold uppercase tracking-[0.16em] text-ink/50">{t('journal.next')}</p>
              <p className="mt-2 font-display text-2xl transition-colors group-hover:text-wine sm:text-3xl">{localize(next.title, locale)}</p>
            </div>
            <ArrowRight size={20} className="shrink-0 text-ink/52 transition group-hover:translate-x-1 group-hover:text-ink" />
          </Link>
        </div>
      </div>
    </article>
  )
}
