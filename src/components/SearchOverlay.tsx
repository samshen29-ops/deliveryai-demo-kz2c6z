import { useMemo, useState, type MouseEvent } from 'react'
import { ArrowRight, Search, X } from 'lucide-react'
import { Link } from '@/components/Link'
import { ScarfArt } from '@/components/ScarfArt'
import { Sheet } from '@/components/Sheet'
import { useLocale } from '@/hooks/useLocale'
import { products } from '@/data/products'
import { journalArticles } from '@/data/journal'
import { cn, localize } from '@/lib/utils'

export function SearchOverlay({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { t, locale } = useLocale()
  const [query, setQuery] = useState('')

  const normalized = query.trim().toLowerCase()
  const matchedProducts = useMemo(() => {
    if (!normalized) return products.slice(0, 3)
    return products.filter((product) => {
      const haystack = [
        product.name.en, product.name.zh, product.subtitle.en, product.subtitle.zh,
        product.story.en, product.story.zh, product.collection, product.pattern,
        ...product.notes.flatMap((note) => [note.en, note.zh]),
      ].join(' ').toLowerCase()
      return haystack.includes(normalized) || (normalized.includes('gift') && product.priceUsd < 250) || (normalized.includes('礼物') && product.priceCny < 1800)
    })
  }, [normalized])
  const matchedArticles = useMemo(() => {
    if (!normalized) return []
    return journalArticles.filter((article) =>
      [article.title.en, article.title.zh, article.excerpt.en, article.excerpt.zh, article.category.en, article.category.zh].join(' ').toLowerCase().includes(normalized),
    ).slice(0, 3)
  }, [normalized])

  const close = () => { onOpenChange(false); setQuery('') }
  const go = (to: string, event: MouseEvent) => {
    event.preventDefault()
    window.location.hash = to
    close()
  }

  return (
    <Sheet open={open} onOpenChange={(value) => { onOpenChange(value); if (!value) setQuery('') }} title={t('search.title')} side="top" hideHeader className="max-h-[92svh] bg-parchment">
      <div className="mx-auto flex min-h-[65svh] w-full max-w-6xl flex-col px-5 pb-10 pt-7 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between">
          <p className="eyebrow">{t('search.title')}</p>
          <button type="button" onClick={close} className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 transition hover:bg-ink hover:text-parchment" aria-label={t('search.close')}>
            <X size={18} strokeWidth={1.4} />
          </button>
        </div>
        <div className="mt-10 flex items-center gap-4 border-b border-ink/25 pb-4 sm:mt-14">
          <Search size={24} strokeWidth={1.2} className="text-ink/50" />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('search.placeholder')}
            className="w-full bg-transparent font-display text-2xl tracking-[-0.01em] text-ink outline-none placeholder:text-ink/55 sm:text-4xl"
            aria-label={t('common.search')}
          />
          {query && <button type="button" onClick={() => setQuery('')} className="text-[10px] uppercase tracking-[0.14em] text-ink/55 hover:text-ink">{t('common.close')}</button>}
        </div>

        {!normalized && (
          <div className="mt-7 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[10px] uppercase tracking-[0.14em] text-ink/52">{t('search.popular')}</span>
            {[t('search.popular_a'), t('search.popular_b'), t('search.popular_c')].map((term) => (
              <button key={term} type="button" onClick={() => setQuery(term)} className="rounded-full border border-ink/15 px-3 py-1.5 text-[10px] text-ink/65 transition hover:border-ink/40 hover:text-ink">{term}</button>
            ))}
          </div>
        )}

        <div className="mt-9">
          {normalized && matchedProducts.length === 0 && matchedArticles.length === 0 ? (
            <div className="py-10">
              <p className="font-display text-3xl text-ink">{t('common.no_results')}</p>
              <p className="mt-3 text-sm text-ink/55">{t('search.no_results', { query })}</p>
            </div>
          ) : (
            <>
              <div className="flex items-baseline justify-between border-b border-ink/10 pb-3">
                <h3 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/55">{normalized ? t('search.results') : t('home.featured_eyebrow')}</h3>
                <Link to="/shop" onClick={(event) => go('/shop', event)} className="flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-ink/55 hover:text-ink">{t('common.view_all')} <ArrowRight size={12} /></Link>
              </div>
              <div className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
                {matchedProducts.slice(0, 6).map((product) => (
                  <Link key={product.id} to={`/products/${product.slug}`} onClick={(event) => go(`/products/${product.slug}`, event)} className="group flex items-center gap-4 border-b border-ink/10 py-4 transition hover:bg-ink/[0.025]">
                    <ScarfArt pattern={product.pattern} palette={product.colorways[0].palette} className="h-[76px] w-[76px] shrink-0" showBrand={false} />
                    <div className="min-w-0">
                      <p className="font-display text-xl leading-tight text-ink group-hover:text-wine">{localize(product.name, locale)}</p>
                      <p className="mt-1 text-[9px] uppercase tracking-[0.14em] text-ink/52">{localize(product.subtitle, locale)}</p>
                      <p className="mt-2 text-[11px] text-ink/60">{locale === 'zh' ? `¥${product.priceCny}` : `$${product.priceUsd}`}</p>
                    </div>
                  </Link>
                ))}
              </div>
              {matchedArticles.length > 0 && (
                <div className="mt-10">
                  <h3 className="border-b border-ink/10 pb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/55">{t('search.journal_results')}</h3>
                  {matchedArticles.map((article) => (
                    <Link key={article.slug} to={`/journal/${article.slug}`} onClick={(event) => go(`/journal/${article.slug}`, event)} className="flex items-center justify-between gap-4 border-b border-ink/10 py-4 hover:text-wine">
                      <span className="font-display text-xl">{localize(article.title, locale)}</span>
                      <span className="text-[9px] uppercase tracking-[0.14em] text-ink/50">{localize(article.readTime, locale)}</span>
                    </Link>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
        <p className={cn('mt-auto pt-10 text-[9px] uppercase tracking-[0.16em] text-ink/55')}>{t('brand.tagline')}</p>
      </div>
    </Sheet>
  )
}
