import { X } from 'lucide-react'
import { ScarfArt } from '@/components/ScarfArt'
import { QuantityStepper } from '@/components/QuantityStepper'
import { useCart } from '@/hooks/useCart'
import { useLocale } from '@/hooks/useLocale'
import { formatPrice, localize } from '@/lib/utils'
import type { ExpandedCartLine } from '@/lib/cart'

export function CartItemRow({ item, compact = false }: { item: ExpandedCartLine; compact?: boolean }) {
  const { t, locale } = useLocale()
  const { setQuantity, remove } = useCart()
  const { product, colorway, line } = item
  const name = localize(product.name, locale)

  return (
    <div className={compact ? 'flex gap-4 py-5' : 'flex gap-5 py-6'}>
      <div className={compact ? 'w-[74px] shrink-0' : 'w-[104px] shrink-0'}>
        <div className="aspect-square overflow-hidden bg-sand">
          <ScarfArt pattern={product.pattern} palette={colorway.palette} className="h-full w-full" showBrand={false} />
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate font-display text-lg leading-tight text-ink">{name}</h3>
            <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-ink/55">
              {localize(colorway.name, locale)} · {t('common.size')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => remove(product.id, colorway.id)}
            aria-label={t('cart.remove_item', { name })}
            className="mt-0.5 text-ink/50 transition hover:text-wine focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-wine"
          >
            <X size={16} strokeWidth={1.4} />
          </button>
        </div>
        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          <QuantityStepper
            value={line.quantity}
            onChange={(value) => setQuantity(product.id, colorway.id, value)}
            label={t('cart.quantity_for', { name })}
            className="h-8 [&>button]:h-8 [&>button]:w-8"
          />
          <p className="text-[12px] text-ink/75">{formatPrice(product.priceUsd * line.quantity, product.priceCny * line.quantity, locale)}</p>
        </div>
      </div>
    </div>
  )
}
