import { useEffect, useMemo, useState } from 'react'
import { ChevronRight, Heart, Plus, RotateCcw, ShieldCheck, Truck } from 'lucide-react'
import { Link } from '@/components/Link'
import { ProductCard } from '@/components/ProductCard'
import { QuantityStepper } from '@/components/QuantityStepper'
import { Reveal } from '@/components/Reveal'
import { ScarfArt } from '@/components/ScarfArt'
import { Button } from '@/components/ui/button'
import { getProduct, products } from '@/data/products'
import { useCart } from '@/hooks/useCart'
import { useLocale } from '@/hooks/useLocale'
import { useSeo } from '@/hooks/useSeo'
import { localize } from '@/lib/utils'
import { NotFoundPage } from '@/pages/NotFoundPage'

export function ProductPage({ slug, onOpenCart }: { slug: string; onOpenCart: () => void }) {
  const { t, locale } = useLocale()
  const product = getProduct(slug)
  const { add, toggleWishlist, isWishlisted } = useCart()
  const [colorwayId, setColorwayId] = useState(product?.colorways[0].id ?? '')
  const [quantity, setQuantity] = useState(1)
  const [view, setView] = useState<'flat' | 'folded' | 'lifestyle'>('flat')

  useEffect(() => {
    setColorwayId(product?.colorways[0].id ?? '')
    setQuantity(1)
    setView('flat')
  }, [product])

  const description = useMemo(() => (product ? localize(product.story, locale) : ''), [product, locale])

  useSeo({
    title: product ? `${localize(product.name, locale)} — Maison Élan` : 'Piece not found — Maison Élan',
    description,
    path: `/products/${slug}`,
    image: product?.image,
    type: 'product',
    product: product ? {
      name: localize(product.name, locale),
      description,
      price: locale === 'zh' ? product.priceCny : product.priceUsd,
      currency: locale === 'zh' ? 'CNY' : 'USD',
      image: product.image,
    } : undefined,
  })

  if (!product) return <NotFoundPage />

  const colorway = product.colorways.find((item) => item.id === colorwayId) ?? product.colorways[0]
  const saved = isWishlisted(product.id)
  const related = products.filter((item) => item.id !== product.id).slice(0, 3)

  const handleAdd = () => {
    add(product.id, colorway.id, quantity)
    onOpenCart()
  }

  return (
    <div>
      <div className="mx-auto max-w-[1600px] px-5 pt-6 sm:px-8 lg:px-10">
        <nav className="flex items-center gap-2 text-[9px] uppercase tracking-[0.13em] text-ink/50" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-ink">{t('product.home')}</Link>
          <ChevronRight size={10} />
          <Link to="/shop" className="hover:text-ink">{t('product.collection')}</Link>
          <ChevronRight size={10} />
          <span className="text-ink/60">{localize(product.name, locale)}</span>
        </nav>
      </div>

      <section className="mx-auto grid max-w-[1600px] gap-10 px-5 pb-16 pt-7 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-16 lg:px-10 lg:pb-24 lg:pt-10">
        <div>
          <div>
            <div
              className="relative aspect-square overflow-hidden"
              style={{ background: `linear-gradient(145deg, ${colorway.palette.soft} 0%, ${colorway.palette.bg} 135%)` }}
            >
              <div className="absolute inset-0 opacity-25 texture-grain" />
              {view === 'lifestyle' ? (
                <img src={product.image} alt={`${localize(product.name, locale)} — ${localize(product.subtitle, locale)}`} className="h-full w-full object-cover" />
              ) : (
                <div className={`absolute transition-all duration-500 ${view === 'flat' ? 'inset-[10%]' : 'inset-[-12%] rotate-45 scale-[.78]'}`}>
                  <div className="scarf-fabric h-full w-full shadow-[0_40px_100px_rgba(31,28,22,0.3)]">
                    <ScarfArt pattern={product.pattern} palette={colorway.palette} className="h-full w-full" label={`${localize(product.name, locale)} — ${localize(colorway.name, locale)}`} />
                  </div>
                </div>
              )}
              <span className="absolute bottom-5 left-5 text-[8px] uppercase tracking-[0.18em] text-ink/55">Maison Élan · {t('common.size')}</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3">
              {[
                { key: 'flat' as const, label: locale === 'zh' ? '平铺' : 'Flat' },
                { key: 'folded' as const, label: locale === 'zh' ? '折叠' : 'Folded' },
                { key: 'lifestyle' as const, label: locale === 'zh' ? '佩戴' : 'Worn' },
              ].map((thumb) => (
                <button
                  key={thumb.key}
                  type="button"
                  onClick={() => setView(thumb.key)}
                  className={`relative aspect-[4/3] overflow-hidden border transition ${view === thumb.key ? 'border-ink' : 'border-transparent hover:border-ink/25'}`}
                  aria-pressed={view === thumb.key}
                  aria-label={thumb.label}
                >
                  {thumb.key === 'lifestyle' ? (
                    <img src={product.image} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center" style={{ backgroundColor: colorway.palette.soft }}>
                      <div className={`w-[62%] ${thumb.key === 'folded' ? 'rotate-45' : ''}`}>
                        <ScarfArt pattern={product.pattern} palette={colorway.palette} className="aspect-square" showBrand={false} />
                      </div>
                    </div>
                  )}
                  <span className="absolute bottom-1.5 left-2 text-[7px] uppercase tracking-[0.14em] text-parchment mix-blend-difference">{thumb.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:py-4">
          <Reveal>
            <p className="eyebrow">{product.collection === 'limited' ? t('common.limited') : product.collection === 'new' ? t('common.new') : product.collection === 'bestseller' ? t('common.bestseller') : t('common.signature')}</p>
            <h1 className="mt-5 font-display text-[clamp(3.4rem,6vw,5.8rem)] leading-[0.9] tracking-[-0.04em] text-ink">{localize(product.name, locale)}</h1>
            <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-ink/52">{localize(product.subtitle, locale)}</p>
            <p className="mt-7 font-display text-3xl text-ink">{locale === 'zh' ? `¥${product.priceCny.toLocaleString('zh-CN')}` : `$${product.priceUsd}`}</p>
            {product.edition && <p className="mt-2 text-[10px] uppercase tracking-[0.12em] text-wine">{localize(product.edition, locale)}</p>}

            <p className="mt-7 max-w-xl text-[13px] leading-7 text-ink/60">{description}</p>

            <div className="mt-8 border-t border-ink/10 pt-6">
              <div className="flex items-center justify-between">
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-ink/55">{t('product.color')}</p>
                <p className="text-[10px] text-ink/55">{localize(colorway.name, locale)}</p>
              </div>
              <div className="mt-3 flex gap-2.5">
                {product.colorways.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setColorwayId(item.id)}
                    aria-label={localize(item.name, locale)}
                    aria-pressed={item.id === colorway.id}
                    className={`relative h-9 w-9 rounded-full border-2 transition ${item.id === colorway.id ? 'border-ink' : 'border-transparent hover:border-ink/30'}`}
                  >
                    <span className="absolute inset-[3px] rounded-full border border-ink/10" style={{ backgroundColor: item.hex }} />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7">
              <div className="flex gap-3">
                <QuantityStepper value={quantity} onChange={setQuantity} label={t('common.quantity')} />
                <Button onClick={handleAdd} className="h-[52px] flex-1">
                  {t('product.add')} <Plus size={14} className="ml-2" />
                </Button>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  className="flex items-center gap-2 text-[9px] uppercase tracking-[0.14em] text-ink/50 transition hover:text-wine"
                  aria-pressed={saved}
                >
                  <Heart size={14} strokeWidth={1.4} fill={saved ? 'currentColor' : 'none'} className={saved ? 'text-wine' : ''} />
                  {saved ? t('product.wishlist_remove') : t('product.wishlist_add')}
                </button>
                <span className="text-[8px] uppercase tracking-[0.15em] text-ink/55">SKU {product.id.replace('p-', '').toUpperCase()}-{colorway.id.toUpperCase()}</span>
              </div>
            </div>

            <div className="mt-7 grid gap-3 border-y border-ink/10 py-5 sm:grid-cols-3">
              <div className="flex items-center gap-2.5 text-[9px] uppercase tracking-[0.1em] text-ink/50"><Truck size={15} strokeWidth={1.3} /> {locale === 'zh' ? '全球配送' : 'Worldwide delivery'}</div>
              <div className="flex items-center gap-2.5 text-[9px] uppercase tracking-[0.1em] text-ink/50"><RotateCcw size={15} strokeWidth={1.3} /> {locale === 'zh' ? '30 天退换' : '30-day returns'}</div>
              <div className="flex items-center gap-2.5 text-[9px] uppercase tracking-[0.1em] text-ink/50"><ShieldCheck size={15} strokeWidth={1.3} /> {locale === 'zh' ? '手工制作' : 'Hand-finished'}</div>
            </div>

            <div className="mt-2 divide-y divide-ink/10">
              <details open className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/70">
                  {t('product.details')} <span className="text-lg font-normal group-open:hidden">+</span><span className="hidden text-lg group-open:block">−</span>
                </summary>
                <div className="mt-5">
                  <div className="grid grid-cols-2 gap-x-6 gap-y-4 text-[11px]">
                    <div><p className="text-ink/50">{t('product.size_label')}</p><p className="mt-1 text-ink/75">{t('product.size_value')}</p></div>
                    <div><p className="text-ink/50">{t('product.material_label')}</p><p className="mt-1 text-ink/75">{t('product.material_value')}</p></div>
                    <div><p className="text-ink/50">{t('product.finish_label')}</p><p className="mt-1 text-ink/75">{t('product.finish_value')}</p></div>
                    <div><p className="text-ink/50">{t('product.made_label')}</p><p className="mt-1 text-ink/75">{t('product.made_value')}</p></div>
                  </div>
                  <p className="mt-5 text-[11px] leading-6 text-ink/55">{t('product.details_body')}</p>
                </div>
              </details>
              <details className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/70">
                  {t('product.care_title')} <span className="text-lg font-normal group-open:hidden">+</span><span className="hidden text-lg group-open:block">−</span>
                </summary>
                <p className="mt-4 text-[11px] leading-6 text-ink/55">{t('product.care_body')}</p>
              </details>
              <details className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/70">
                  {t('product.shipping_title')} <span className="text-lg font-normal group-open:hidden">+</span><span className="hidden text-lg group-open:block">−</span>
                </summary>
                <p className="mt-4 text-[11px] leading-6 text-ink/55">{t('product.shipping_body')}</p>
              </details>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-sand/50">
        <div className="mx-auto grid max-w-[1600px] lg:grid-cols-2">
          <Reveal className="relative min-h-[440px] overflow-hidden lg:min-h-[640px]">
            <img src={product.detailImage} alt={`${localize(product.name, locale)} styling inspiration`} className="absolute inset-0 h-full w-full object-cover" />
          </Reveal>
          <Reveal className="flex items-center px-5 py-16 sm:px-10 lg:px-16 lg:py-20" delay={100}>
            <div className="max-w-xl">
              <p className="eyebrow">{t('product.story_title')}</p>
              <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">{t('product.inspiration')}</h2>
              <p className="mt-6 text-[14px] leading-7 text-ink/60">{localize(product.story, locale)}</p>
              <p className="mt-6 font-display text-2xl italic text-wine">{localize(product.inspiration, locale)}</p>
              <div className="mt-9 border-t border-ink/15 pt-5">
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-ink/52">{t('product.notes')}</p>
                <ul className="mt-4 space-y-2">
                  {product.notes.map((note) => (
                    <li key={note.en} className="flex items-center gap-3 text-[11px] text-ink/60"><span className="h-1 w-1 rounded-full bg-wine" />{localize(note, locale)}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <Reveal>
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow">{t('product.complete')}</p>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl">{t('product.related')}</h2>
            </div>
            <Link to="/shop" className="hidden text-[9px] font-semibold uppercase tracking-[0.16em] text-ink/50 hover:text-ink sm:block">{t('common.view_all')} →</Link>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item, index) => <ProductCard key={item.id} product={item} index={index} />)}
        </div>
      </section>
    </div>
  )
}
