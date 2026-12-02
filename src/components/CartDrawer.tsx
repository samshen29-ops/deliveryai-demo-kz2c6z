import { ArrowRight, ShoppingBag } from 'lucide-react'
import { CartItemRow } from '@/components/CartItemRow'
import { Link } from '@/components/Link'
import { Sheet } from '@/components/Sheet'
import { useCart } from '@/hooks/useCart'
import { useLocale } from '@/hooks/useLocale'
import { expandCart } from '@/lib/cart'
import { formatPrice, freeShippingThreshold, subtotalForLocale } from '@/lib/utils'

export function CartDrawer({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { t, locale } = useLocale()
  const { lines, count, subtotalUsd, subtotalCny } = useCart()
  const items = expandCart(lines)
  const threshold = freeShippingThreshold(locale)
  const subtotal = subtotalForLocale(subtotalUsd, subtotalCny, locale)
  const remaining = Math.max(0, threshold - subtotal)
  const progress = Math.min(100, (subtotal / threshold) * 100)

  return (
    <Sheet open={open} onOpenChange={onOpenChange} title={t('cart.title')} side="right" className="max-w-[460px]">
      {items.length === 0 ? (
        <div className="flex h-full min-h-[60vh] flex-col items-center justify-center px-8 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-ink/15 text-ink/52"><ShoppingBag size={26} strokeWidth={1.1} /></span>
          <h3 className="mt-6 font-display text-3xl">{t('common.empty_bag')}</h3>
          <p className="mt-3 max-w-xs text-sm leading-6 text-ink/55">{t('common.empty_bag_desc')}</p>
          <Link to="/shop" onClick={(event) => { event.preventDefault(); window.location.hash = '/shop'; onOpenChange(false) }} className="mt-7 inline-flex h-12 items-center justify-center rounded-full bg-ink px-7 text-[10px] font-semibold uppercase tracking-[0.18em] text-parchment transition hover:bg-wine">
            {t('cart.empty_cta')} <ArrowRight size={14} className="ml-2" />
          </Link>
        </div>
      ) : (
        <div className="flex h-full flex-col">
          <div className="border-b border-ink/10 px-5 py-4 sm:px-7">
            <p className="text-[10px] uppercase tracking-[0.12em] text-ink/55">{count === 1 ? t('cart.count_one', { count }) : t('cart.count_other', { count })}</p>
            <div className="mt-3 h-1 overflow-hidden rounded-full bg-ink/10">
              <div className="h-full rounded-full bg-wine transition-[width] duration-700" style={{ width: `${progress}%` }} />
            </div>
            <p className="mt-2.5 text-[10px] leading-4 text-ink/55">
              {remaining === 0 ? t('cart.unlocked') : t('cart.remaining', { amount: formatPrice(remaining, remaining, locale) })}
            </p>
          </div>

          <div className="flex-1 overflow-y-auto px-5 sm:px-7">
            <div className="divide-y divide-ink/10">
              {items.map((item) => <CartItemRow key={`${item.product.id}-${item.colorway.id}`} item={item} compact />)}
            </div>
            <div className="border-t border-ink/10 py-5">
              <div className="flex items-center justify-between bg-sand/55 px-4 py-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/70">{t('cart.gift_wrap')}</p>
                  <p className="mt-1 text-[10px] text-ink/55">{t('cart.gift_wrap_note')}</p>
                </div>
                <span className="text-[9px] uppercase tracking-[0.12em] text-olive">{t('cart.gift_wrap_price')}</span>
              </div>
            </div>
          </div>

          <div className="border-t border-ink/15 bg-parchment px-5 py-5 sm:px-7">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/55">{t('common.subtotal')}</span>
              <span className="font-display text-2xl">{formatPrice(subtotalUsd, subtotalCny, locale)}</span>
            </div>
            <p className="mt-2 text-[9px] leading-4 text-ink/52">{t('cart.checkout_note')}</p>
            <Link to="/checkout" onClick={(event) => { event.preventDefault(); window.location.hash = '/checkout'; onOpenChange(false) }} className="mt-4 flex h-12 items-center justify-center rounded-full bg-ink text-[10px] font-semibold uppercase tracking-[0.18em] text-parchment transition hover:bg-wine">
              {t('common.checkout')} <ArrowRight size={14} className="ml-2" />
            </Link>
            <div className="mt-3 flex items-center justify-between">
              <Link to="/cart" onClick={(event) => { event.preventDefault(); window.location.hash = '/cart'; onOpenChange(false) }} className="text-[9px] uppercase tracking-[0.14em] text-ink/50 underline-offset-4 hover:text-ink hover:underline">{t('common.view_bag')}</Link>
              <button type="button" onClick={() => onOpenChange(false)} className="text-[9px] uppercase tracking-[0.14em] text-ink/50 underline-offset-4 hover:text-ink hover:underline">{t('common.continue_shopping')}</button>
            </div>
          </div>
        </div>
      )}
    </Sheet>
  )
}
