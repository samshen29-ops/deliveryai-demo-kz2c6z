import { ArrowLeft, ArrowRight, ShoppingBag } from 'lucide-react'
import { CartItemRow } from '@/components/CartItemRow'
import { Link } from '@/components/Link'
import { Reveal } from '@/components/Reveal'
import { useCart } from '@/hooks/useCart'
import { useLocale } from '@/hooks/useLocale'
import { useSeo } from '@/hooks/useSeo'
import { expandCart } from '@/lib/cart'
import { formatPrice, freeShippingThreshold, subtotalForLocale } from '@/lib/utils'

export function CartPage() {
  const { t, locale } = useLocale()
  const { lines, count, subtotalUsd, subtotalCny } = useCart()
  const items = expandCart(lines)
  const subtotal = subtotalForLocale(subtotalUsd, subtotalCny, locale)
  const threshold = freeShippingThreshold(locale)
  const remaining = Math.max(0, threshold - subtotal)
  const progress = Math.min(100, (subtotal / threshold) * 100)
  useSeo({ title: `${t('cart.title')} — Maison Élan`, description: t('common.empty_bag_desc'), path: '/cart' })

  return (
    <div className="mx-auto min-h-[70svh] max-w-[1400px] px-5 py-12 sm:px-8 lg:px-10 lg:py-20">
      <div className="flex items-end justify-between gap-5 border-b border-ink/12 pb-7">
        <div>
          <p className="eyebrow">Your selection</p>
          <h1 className="mt-4 font-display text-5xl leading-none sm:text-6xl">{t('cart.title')}</h1>
        </div>
        <p className="text-[10px] uppercase tracking-[0.15em] text-ink/52">{count === 1 ? t('cart.count_one', { count }) : t('cart.count_other', { count })}</p>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center py-24 text-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full border border-ink/12 text-ink/50"><ShoppingBag size={30} strokeWidth={1} /></span>
          <h2 className="mt-7 font-display text-4xl">{t('common.empty_bag')}</h2>
          <p className="mt-3 max-w-sm text-sm leading-6 text-ink/50">{t('common.empty_bag_desc')}</p>
          <Link to="/shop" className="mt-8 inline-flex h-13 items-center gap-3 rounded-full bg-ink px-8 text-[10px] font-semibold uppercase tracking-[0.18em] text-parchment transition hover:bg-wine">{t('cart.empty_cta')} <ArrowRight size={14} /></Link>
        </div>
      ) : (
        <div className="grid gap-10 py-8 lg:grid-cols-[1.35fr_.65fr] lg:gap-16">
          <Reveal>
            <div className="border-y border-ink/10">
              {items.map((item) => <CartItemRow key={`${item.product.id}-${item.colorway.id}`} item={item} />)}
            </div>
            <div className="mt-7 border border-ink/10 bg-sand/40 p-5">
              <label htmlFor="order-note" className="text-[9px] font-semibold uppercase tracking-[0.15em] text-ink/55">{t('cart.note_label')}</label>
              <textarea id="order-note" rows={3} placeholder={t('cart.note_placeholder')} className="mt-3 w-full resize-none border-b border-ink/20 bg-transparent pb-2 text-[12px] outline-none placeholder:text-ink/55 focus:border-ink" />
            </div>
            <Link to="/shop" className="mt-7 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.15em] text-ink/55 hover:text-ink"><ArrowLeft size={13} /> {t('common.continue_shopping')}</Link>
          </Reveal>

          <Reveal delay={80}>
            <div className="sticky top-28 border border-ink/12 bg-sand/30 p-6 sm:p-8">
              <h2 className="font-display text-3xl">{t('cart.summary')}</h2>
              <div className="mt-5">
                <div className="h-1 overflow-hidden rounded-full bg-ink/10">
                  <div className="h-full rounded-full bg-wine transition-[width] duration-700" style={{ width: `${progress}%` }} />
                </div>
                <p className="mt-2.5 text-[10px] leading-4 text-ink/50">{remaining === 0 ? t('cart.unlocked') : t('cart.remaining', { amount: formatPrice(remaining, remaining, locale) })}</p>
              </div>
              <div className="mt-6 space-y-3 border-y border-ink/10 py-5 text-[12px]">
                <div className="flex justify-between"><span className="text-ink/50">{t('common.subtotal')}</span><span>{formatPrice(subtotalUsd, subtotalCny, locale)}</span></div>
                <div className="flex justify-between"><span className="text-ink/50">{t('common.shipping')}</span><span className="text-olive">{remaining === 0 ? t('checkout.free') : '—'}</span></div>
                <div className="flex justify-between"><span className="text-ink/50">{t('cart.gift_wrap')}</span><span className="text-olive">{t('cart.gift_wrap_price')}</span></div>
              </div>
              <div className="flex items-baseline justify-between pt-5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.15em]">{t('common.total')}</span>
                <span className="font-display text-3xl">{formatPrice(subtotalUsd, subtotalCny, locale)}</span>
              </div>
              <p className="mt-2 text-[9px] leading-4 text-ink/50">{t('cart.checkout_note')}</p>
              <Link to="/checkout" className="mt-5 flex h-13 items-center justify-center rounded-full bg-ink text-[10px] font-semibold uppercase tracking-[0.18em] text-parchment transition hover:bg-wine">{t('common.checkout')} <ArrowRight size={14} className="ml-2" /></Link>
              <p className="mt-4 text-center text-[8px] uppercase tracking-[0.13em] text-ink/55">Visa · Mastercard · Amex · Apple Pay</p>
            </div>
          </Reveal>
        </div>
      )}
    </div>
  )
}
