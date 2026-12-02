import { Heart, Plus } from 'lucide-react'
import { ScarfArt } from '@/components/ScarfArt'
import { Link } from '@/components/Link'
import { useCart } from '@/hooks/useCart'
import { useLocale } from '@/hooks/useLocale'
import { cn, formatPrice, localize } from '@/lib/utils'
import type { Product } from '@/types'

export function ProductCard({ product, className, index = 0 }: { product: Product; className?: string; index?: number }) {
  const { t, locale } = useLocale()
  const { add, toggleWishlist, isWishlisted } = useCart()
  const quickAdd = () => {
    add(product.id, product.colorways[0].id)
    window.dispatchEvent(new CustomEvent('maison:added'))
  }
  const colorway = product.colorways[0]
  const saved = isWishlisted(product.id)
  const badge = product.collection === 'limited' ? t('common.limited') : product.collection === 'new' ? t('common.new') : product.collection === 'bestseller' ? t('common.bestseller') : null

  return (
    <article className={cn('group', className)}>
      <div className="relative">
        <Link to={`/products/${product.slug}`} className="block" aria-label={localize(product.name, locale)}>
          <div
            className="relative aspect-[4/5] overflow-hidden"
            style={{ background: `linear-gradient(145deg, ${colorway.palette.soft} 0%, ${colorway.palette.bg} 130%)` }}
          >
            <div className="absolute inset-0 opacity-30 mix-blend-soft-light texture-grain" />
            <div className="absolute inset-[11%] transition-transform duration-700 ease-out group-hover:scale-[1.035] group-hover:-rotate-1">
              <div className="scarf-fabric h-full w-full shadow-[0_26px_60px_rgba(31,28,22,0.25)]">
                <ScarfArt pattern={product.pattern} palette={colorway.palette} className="h-full w-full" showBrand={false} />
              </div>
            </div>
            <div className="absolute left-4 top-4 flex items-center gap-2">
              {badge && <span className="bg-parchment/90 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-ink backdrop-blur">{badge}</span>}
            </div>
            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 translate-y-3 whitespace-nowrap rounded-full bg-ink/90 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-parchment opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              {t('common.discover')}
            </span>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? t('product.wishlist_remove') : t('product.wishlist_add')}
          aria-pressed={saved}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-parchment/80 text-ink backdrop-blur transition hover:scale-105 hover:bg-parchment focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wine"
        >
          <Heart size={16} strokeWidth={1.5} fill={saved ? 'currentColor' : 'none'} />
        </button>
        <button
          type="button"
          onClick={quickAdd}
          aria-label={`${t('common.add_to_bag')} — ${localize(product.name, locale)}`}
          className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-ink text-parchment shadow-lg transition-all duration-300 hover:bg-wine lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:focus-visible:translate-y-0 lg:focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wine"
        >
          <Plus size={17} strokeWidth={1.6} />
        </button>
      </div>
      <div className="flex items-start justify-between gap-4 pt-4">
        <div>
          <Link to={`/products/${product.slug}`} className="inline-block">
            <h3 className="font-display text-[1.35rem] leading-tight text-ink transition-colors group-hover:text-wine">{localize(product.name, locale)}</h3>
          </Link>
          <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-ink/55">{localize(product.subtitle, locale)}</p>
        </div>
        <p className="shrink-0 pt-1 text-[12px] tracking-[0.04em] text-ink/75">{formatPrice(product.priceUsd, product.priceCny, locale)}</p>
      </div>
      <div className="mt-3 flex items-center gap-1.5" aria-label={t('product.color')}>
        {product.colorways.map((item) => (
          <span key={item.id} className="h-2.5 w-2.5 rounded-full border border-ink/15" style={{ backgroundColor: item.hex }} title={localize(item.name, locale)} />
        ))}
        <span className="ml-1 text-[9px] uppercase tracking-[0.14em] text-ink/50">{t('common.size')}</span>
      </div>
      <span className="sr-only" data-testid={`product-${index}`}>{localize(product.name, locale)}</span>
    </article>
  )
}
