import { ArrowRight, Check } from 'lucide-react'
import { Link } from '@/components/Link'
import { getProductById } from '@/data/products'
import { ScarfArt } from '@/components/ScarfArt'
import { useLocale } from '@/hooks/useLocale'
import { useSeo } from '@/hooks/useSeo'
import { readOrder } from '@/lib/orders'
import { formatPrice, localize } from '@/lib/utils'

export function ConfirmationPage({ orderId }: { orderId: string }) {
  const { t, locale } = useLocale()
  const order = readOrder(orderId)
  useSeo({ title: `${t('confirmation.eyebrow')} — Maison Élan`, description: t('confirmation.text', { email: order?.email ?? '' }), path: `/order/${orderId}` })

  if (!order) {
    return (
      <div className="mx-auto flex min-h-[70svh] max-w-2xl flex-col items-center justify-center px-5 text-center">
        <p className="eyebrow">{t('confirmation.eyebrow')}</p>
        <h1 className="mt-5 font-display text-4xl">{t('confirmation.empty_title')}</h1>
        <p className="mt-3 text-sm text-ink/50">{t('confirmation.empty_text')}</p>
        <Link to="/shop" className="mt-7 inline-flex h-12 items-center rounded-full bg-ink px-7 text-[10px] font-semibold uppercase tracking-[0.16em] text-parchment hover:bg-wine">{t('cart.empty_cta')}</Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1100px] px-5 py-16 sm:px-8 lg:py-24">
      <div className="text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-olive/30 bg-olive/10 text-olive"><Check size={25} strokeWidth={1.4} /></span>
        <p className="eyebrow mt-7 justify-center">{t('confirmation.eyebrow')}</p>
        <h1 className="mx-auto mt-5 max-w-2xl font-display text-5xl leading-[0.98] sm:text-6xl">{t('confirmation.title')}</h1>
        <p className="mx-auto mt-5 max-w-xl text-[13px] leading-6 text-ink/55">{t('confirmation.text', { email: order.email })}</p>
      </div>

      <div className="mt-12 grid gap-8 border-y border-ink/12 py-8 sm:grid-cols-3">
        <div>
          <p className="text-[8px] font-semibold uppercase tracking-[0.16em] text-ink/50">{t('confirmation.order_number')}</p>
          <p className="mt-2 text-[12px] tracking-[0.06em]">{order.id}</p>
        </div>
        <div>
          <p className="text-[8px] font-semibold uppercase tracking-[0.16em] text-ink/50">{t('confirmation.delivery')}</p>
          <p className="mt-2 text-[12px]">{t('confirmation.delivery_value')}</p>
        </div>
        <div>
          <p className="text-[8px] font-semibold uppercase tracking-[0.16em] text-ink/50">{t('confirmation.address')}</p>
          <p className="mt-2 text-[12px]">{order.name}, {order.address}, {order.city} {order.postal}, {order.country}</p>
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
        <div>
          <h2 className="font-display text-3xl">{t('confirmation.summary')}</h2>
          <div className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
            {order.lines.map((line) => <OrderLine key={`${line.productId}-${line.colorwayId}`} line={line} />)}
          </div>
        </div>
        <div className="border border-ink/12 bg-sand/30 p-6">
          <div className="space-y-3 text-[11px]">
            <div className="flex justify-between"><span className="text-ink/55">{t('common.subtotal')}</span><span>{formatPrice(order.subtotalUsd, order.subtotalCny, locale)}</span></div>
            <div className="flex justify-between"><span className="text-ink/55">{t('common.shipping')}</span><span>{order.shippingUsd === 0 && order.shippingCny === 0 ? t('checkout.free') : formatPrice(order.shippingUsd, order.shippingCny, locale)}</span></div>
            <div className="flex items-baseline justify-between border-t border-ink/10 pt-4"><span className="text-[9px] font-semibold uppercase tracking-[0.14em]">{t('common.total')}</span><span className="font-display text-3xl">{formatPrice(order.totalUsd, order.totalCny, locale)}</span></div>
          </div>
          <p className="mt-5 border-t border-ink/10 pt-4 text-[9px] leading-5 text-ink/52">{t('confirmation.note')}</p>
        </div>
      </div>

      <div className="mt-12 text-center">
        <Link to="/shop" className="inline-flex h-13 items-center rounded-full bg-ink px-8 text-[10px] font-semibold uppercase tracking-[0.18em] text-parchment transition hover:bg-wine">{t('confirmation.continue')} <ArrowRight size={14} className="ml-3" /></Link>
      </div>
    </div>
  )
}

function OrderLine({ line }: { line: import('@/types').CartLine }) {
  const { locale } = useLocale()
  const product = getProductById(line.productId)
  if (!product) return null
  const colorway = product.colorways.find((item) => item.id === line.colorwayId) ?? product.colorways[0]
  return (
    <div className="flex gap-4 py-4">
      <div className="w-16 shrink-0"><ScarfArt pattern={product.pattern} palette={colorway.palette} className="aspect-square" showBrand={false} /></div>
      <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
        <div>
          <p className="font-display text-lg">{localize(product.name, locale)}</p>
          <p className="mt-1 text-[8px] uppercase tracking-[0.12em] text-ink/52">{localize(colorway.name, locale)} · ×{line.quantity}</p>
        </div>
        <p className="text-[11px] text-ink/65">{formatPrice(product.priceUsd * line.quantity, product.priceCny * line.quantity, locale)}</p>
      </div>
    </div>
  )
}
