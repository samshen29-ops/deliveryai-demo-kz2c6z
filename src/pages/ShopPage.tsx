import { useEffect, useMemo, useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { ProductCard } from '@/components/ProductCard'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { useCart } from '@/hooks/useCart'
import { useLocale } from '@/hooks/useLocale'
import { useSeo } from '@/hooks/useSeo'
import { products } from '@/data/products'
import { cn } from '@/lib/utils'

const filters = ['all', 'new', 'signature', 'limited', 'bestseller'] as const
type Filter = typeof filters[number]
type Sort = 'featured' | 'price_low' | 'price_high' | 'new'

export function ShopPage({ collection }: { collection?: string }) {
  const { t, locale } = useLocale()
  const [filter, setFilter] = useState<Filter>(() => (filters.includes(collection as Filter) ? (collection as Filter) : 'all'))
  const [sort, setSort] = useState<Sort>('featured')

  const changeFilter = (nextFilter: Filter) => {
    setFilter(nextFilter)
    const nextHash = nextFilter === 'all' ? '#/shop' : `#/shop?collection=${nextFilter}`
    window.history.replaceState(null, '', nextHash)
  }

  useEffect(() => {
    if (collection && filters.includes(collection as Filter)) setFilter(collection as Filter)
    if (!collection) setFilter('all')
  }, [collection])

  useSeo({
    title: `${t('shop.title')} — Maison Élan`,
    description: t('shop.intro'),
    path: '/shop',
    image: './images/lifestyle-yellow.webp',
  })

  const visible = useMemo(() => {
    const filtered = filter === 'all' ? [...products] : products.filter((product) => product.collection === filter)
    if (sort === 'price_low') filtered.sort((a, b) => a.priceUsd - b.priceUsd)
    if (sort === 'price_high') filtered.sort((a, b) => b.priceUsd - a.priceUsd)
    if (sort === 'new') filtered.sort((a, b) => Number(b.collection === 'new') - Number(a.collection === 'new'))
    return filtered
  }, [filter, sort])

  return (
    <div>
      <section className="border-b border-ink/10 bg-sand/45">
        <div className="mx-auto max-w-[1600px] px-5 pb-14 pt-16 sm:px-8 lg:px-10 lg:pb-20 lg:pt-24">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-[1.35fr_.65fr] lg:items-end">
              <div>
                <p className="eyebrow">{t('shop.eyebrow')}</p>
                <h1 className="mt-6 max-w-4xl font-display text-[clamp(3.4rem,7vw,7rem)] leading-[0.9] tracking-[-0.04em] text-ink">
                  {t('shop.title')}
                </h1>
              </div>
              <div className="lg:pb-2">
                <p className="max-w-md text-[14px] leading-7 text-ink/55">{t('shop.intro')}</p>
                <p className="mt-5 text-[9px] uppercase tracking-[0.18em] text-ink/50">{visible.length} {t('common.results')}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 py-10 sm:px-8 lg:px-10 lg:py-12">
        <div className="sticky top-[68px] z-30 -mx-5 border-b border-ink/10 bg-parchment/95 px-5 py-4 backdrop-blur sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="scrollbar-none flex max-w-full items-center gap-1 overflow-x-auto" role="group" aria-label={t('common.filters')}>
              <SlidersHorizontal size={14} className="mr-2 shrink-0 text-ink/50" />
              {filters.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => changeFilter(item)}
                  aria-pressed={filter === item}
                  className={cn(
                    'shrink-0 rounded-full px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.14em] transition',
                    filter === item ? 'bg-ink text-parchment' : 'text-ink/50 hover:bg-ink/5 hover:text-ink',
                  )}
                >
                  {item === 'all' ? t('shop.filter_all') : t(`common.${item}`)}
                </button>
              ))}
            </div>
            <label className="flex items-center gap-2 text-[9px] uppercase tracking-[0.12em] text-ink/52">
              {t('common.sort')}
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as Sort)}
                className="border-0 bg-transparent py-2 pr-6 text-[9px] font-semibold uppercase tracking-[0.12em] text-ink outline-none"
              >
                <option value="featured">{t('shop.sort_featured')}</option>
                <option value="price_low">{t('shop.sort_price_low')}</option>
                <option value="price_high">{t('shop.sort_price_high')}</option>
                <option value="new">{t('shop.sort_new')}</option>
              </select>
            </label>
          </div>
        </div>

        {visible.length > 0 ? (
          <div className="mt-9 grid gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((product, index) => (
              <Reveal key={product.id} delay={(index % 3) * 70}>
                <ProductCard product={product} index={index} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <p className="font-display text-3xl">{t('common.no_results')}</p>
            <p className="mt-3 text-sm text-ink/50">{t('common.no_results_desc')}</p>
          </div>
        )}

        <Reveal className="mt-20">
          <div className="grid items-center gap-8 border border-ink/10 bg-sand/40 p-6 sm:p-9 lg:grid-cols-[.7fr_1.3fr] lg:p-12">
            <div>
              <p className="eyebrow">{t('shop.note_eyebrow')}</p>
              <h2 className="mt-4 font-display text-4xl">{t('shop.note_title')}</h2>
            </div>
            <div>
              <p className="max-w-2xl text-[13px] leading-7 text-ink/60">{t('shop.note_text')}</p>
              <p className="mt-4 text-[9px] uppercase tracking-[0.18em] text-ink/50">{locale === 'zh' ? '巴黎手绘 · 科莫印制 · 手工卷边' : 'Painted in Paris · Printed in Como · Finished by hand'}</p>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}

export function WishlistPage() {
  const { t } = useLocale()
  const { wishlist } = useCart()
  useSeo({ title: `${t('common.wishlist')} — Maison Élan`, description: t('shop.wishlist_intro'), path: '/wishlist' })
  const saved = products.filter((product) => wishlist.includes(product.id))
  return (
    <div className="mx-auto min-h-[65svh] max-w-[1600px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
      <SectionHeading eyebrow={t('common.wishlist')} title={t('shop.wishlist_title')} intro={t('shop.wishlist_intro')} />
      {saved.length ? (
        <div className="mt-12 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {saved.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
        </div>
      ) : (
        <div className="mt-14 border border-ink/10 bg-sand/35 px-6 py-20 text-center">
          <p className="font-display text-3xl">{t('common.empty_wishlist')}</p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-ink/50">{t('common.empty_wishlist_desc')}</p>
          <a href="#/shop" className="mt-7 inline-flex h-12 items-center justify-center rounded-full bg-ink px-7 text-[10px] font-semibold uppercase tracking-[0.18em] text-parchment transition hover:bg-wine">{t('cart.empty_cta')}</a>
        </div>
      )}
    </div>
  )
}
