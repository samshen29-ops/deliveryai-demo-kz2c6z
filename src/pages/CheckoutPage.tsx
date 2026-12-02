import { useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, Lock } from 'lucide-react'
import { Link } from '@/components/Link'
import { ScarfArt } from '@/components/ScarfArt'
import { useCart } from '@/hooks/useCart'
import { useLocale } from '@/hooks/useLocale'
import { useSeo } from '@/hooks/useSeo'
import { expandCart } from '@/lib/cart'
import { createOrderId, formatPrice, localize, subtotalForLocale } from '@/lib/utils'
import { saveOrder } from '@/lib/orders'

type FormState = {
  email: string
  firstName: string
  lastName: string
  address: string
  apartment: string
  city: string
  postal: string
  country: string
  phone: string
  cardNumber: string
  expiry: string
  cvc: string
  nameOnCard: string
}

const initialForm: FormState = {
  email: '', firstName: '', lastName: '', address: '', apartment: '', city: '', postal: '', country: '',
  phone: '', cardNumber: '', expiry: '', cvc: '', nameOnCard: '',
}

export function CheckoutPage() {
  const { t, locale } = useLocale()
  const { lines, subtotalUsd, subtotalCny, clear } = useCart()
  const items = expandCart(lines)
  const [form, setForm] = useState<FormState>(initialForm)
  const [delivery, setDelivery] = useState<'standard' | 'express'>('standard')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  useSeo({ title: `${t('checkout.title')} — Maison Élan`, description: t('checkout.order_summary'), path: '/checkout' })

  const standardUsd = subtotalUsd >= 200 ? 0 : 15
  const standardCny = subtotalCny >= 1500 ? 0 : 120
  const expressUsd = 25
  const expressCny = 180
  const shippingUsd = delivery === 'express' ? expressUsd : standardUsd
  const shippingCny = delivery === 'express' ? expressCny : standardCny
  const totalUsd = subtotalUsd + shippingUsd
  const totalCny = subtotalCny + shippingCny
  const shipping = subtotalForLocale(shippingUsd, shippingCny, locale)

  const setField = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
    setError('')
  }

  const formatCard = (value: string) => value.replace(/\D/g, '').slice(0, 19).replace(/(.{4})/g, '$1 ').trim()
  const formatExpiry = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 4)
    return digits.length > 2 ? `${digits.slice(0, 2)} / ${digits.slice(2)}` : digits
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const required = [form.email, form.firstName, form.lastName, form.address, form.city, form.postal, form.country, form.cardNumber, form.expiry, form.cvc, form.nameOnCard]
    if (required.some((value) => !value.trim())) {
      setError(t('checkout.required'))
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError(t('checkout.email_invalid'))
      return
    }
    if (form.cardNumber.replace(/\s/g, '').length < 13 || !/^\d{2}\s*\/\s*\d{2}$/.test(form.expiry) || !/^\d{3,4}$/.test(form.cvc)) {
      setError(t('checkout.card_invalid'))
      return
    }

    setSubmitting(true)
    const id = createOrderId()
    saveOrder({
      id,
      createdAt: new Date().toISOString(),
      email: form.email,
      name: `${form.firstName} ${form.lastName}`.trim(),
      address: [form.address, form.apartment].filter(Boolean).join(', '),
      city: form.city,
      postal: form.postal,
      country: form.country,
      delivery,
      lines,
      subtotalUsd,
      subtotalCny,
      shippingUsd,
      shippingCny,
      totalUsd,
      totalCny,
    })
    clear()
    window.setTimeout(() => { window.location.hash = `/order/${id}` }, 550)
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex min-h-[70svh] max-w-2xl flex-col items-center justify-center px-5 text-center">
        <p className="eyebrow">{t('checkout.title')}</p>
        <h1 className="mt-5 font-display text-4xl">{t('confirmation.empty_title')}</h1>
        <p className="mt-3 text-sm text-ink/50">{t('confirmation.empty_text')}</p>
        <Link to="/shop" className="mt-7 inline-flex h-12 items-center rounded-full bg-ink px-7 text-[10px] font-semibold uppercase tracking-[0.16em] text-parchment hover:bg-wine">{t('cart.empty_cta')}</Link>
      </div>
    )
  }

  const inputClass = 'h-11 w-full border-b border-ink/20 bg-transparent text-[13px] text-ink outline-none transition placeholder:text-ink/52 focus:border-ink'
  const labelClass = 'mb-1 block text-[9px] font-semibold uppercase tracking-[0.14em] text-ink/55'

  return (
    <div className="mx-auto max-w-[1400px] px-5 py-10 sm:px-8 lg:px-10 lg:py-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link to="/cart" className="inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-ink/55 hover:text-ink"><ArrowLeft size={13} /> {t('checkout.back_to_bag')}</Link>
        <div className="flex items-center gap-2 text-[8px] uppercase tracking-[0.14em] text-ink/55">
          <span>{t('cart.title')}</span><span>/</span><span className="text-ink">{t('checkout.title')}</span><span>/</span><span>{t('confirmation.eyebrow')}</span>
        </div>
      </div>

      <div className="mt-8 grid gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
        <form onSubmit={submit} noValidate>
          <h1 className="font-display text-5xl leading-none sm:text-6xl">{t('checkout.title')}</h1>
          <p className="mt-4 flex items-center gap-2 text-[9px] uppercase tracking-[0.12em] text-ink/50"><Lock size={12} /> {t('checkout.secure')}</p>

          {error && <p className="mt-6 border border-wine/30 bg-wine/5 px-4 py-3 text-[11px] text-wine" role="alert">{error}</p>}

          <section className="mt-10">
            <h2 className="border-b border-ink/12 pb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/55">{t('checkout.contact')}</h2>
            <div className="mt-5">
              <label htmlFor="email" className={labelClass}>{t('checkout.email')}</label>
              <input id="email" type="email" autoComplete="email" value={form.email} onChange={(e) => setField('email', e.target.value)} placeholder={t('checkout.email_placeholder')} className={inputClass} />
            </div>
          </section>

          <section className="mt-9">
            <h2 className="border-b border-ink/12 pb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/55">{t('checkout.shipping_address')}</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div><label htmlFor="first-name" className={labelClass}>{t('checkout.first_name')}</label><input id="first-name" autoComplete="given-name" value={form.firstName} onChange={(e) => setField('firstName', e.target.value)} className={inputClass} /></div>
              <div><label htmlFor="last-name" className={labelClass}>{t('checkout.last_name')}</label><input id="last-name" autoComplete="family-name" value={form.lastName} onChange={(e) => setField('lastName', e.target.value)} className={inputClass} /></div>
              <div className="sm:col-span-2"><label htmlFor="address" className={labelClass}>{t('checkout.address')}</label><input id="address" autoComplete="street-address" value={form.address} onChange={(e) => setField('address', e.target.value)} className={inputClass} /></div>
              <div className="sm:col-span-2"><label htmlFor="apartment" className={labelClass}>{t('checkout.apartment')}</label><input id="apartment" autoComplete="address-line2" value={form.apartment} onChange={(e) => setField('apartment', e.target.value)} className={inputClass} /></div>
              <div><label htmlFor="city" className={labelClass}>{t('checkout.city')}</label><input id="city" autoComplete="address-level2" value={form.city} onChange={(e) => setField('city', e.target.value)} className={inputClass} /></div>
              <div><label htmlFor="postal" className={labelClass}>{t('checkout.postal')}</label><input id="postal" autoComplete="postal-code" value={form.postal} onChange={(e) => setField('postal', e.target.value)} className={inputClass} /></div>
              <div><label htmlFor="country" className={labelClass}>{t('checkout.country')}</label>
                <select id="country" autoComplete="country-name" value={form.country} onChange={(e) => setField('country', e.target.value)} className={inputClass}>
                  <option value="">—</option>
                  <option value="United States">United States</option>
                  <option value="China">中国</option>
                  <option value="France">France</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Germany">Germany</option>
                  <option value="Italy">Italy</option>
                  <option value="Japan">Japan</option>
                  <option value="Singapore">Singapore</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div><label htmlFor="phone" className={labelClass}>{t('checkout.phone')}</label><input id="phone" type="tel" autoComplete="tel" value={form.phone} onChange={(e) => setField('phone', e.target.value)} className={inputClass} /></div>
            </div>
          </section>

          <section className="mt-9">
            <h2 className="border-b border-ink/12 pb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/55">{t('checkout.delivery')}</h2>
            <div className="mt-4 space-y-2">
              {(['standard', 'express'] as const).map((method) => (
                <label key={method} className={`flex cursor-pointer items-center justify-between border px-4 py-3.5 transition ${delivery === method ? 'border-ink bg-ink/[0.035]' : 'border-ink/12 hover:border-ink/30'}`}>
                  <span className="flex items-center gap-3">
                    <input type="radio" name="delivery" value={method} checked={delivery === method} onChange={() => setDelivery(method)} className="h-3.5 w-3.5 accent-[#4A2226]" />
                    <span>
                      <span className="block text-[11px] font-medium">{t(`checkout.${method}`)}</span>
                      <span className="mt-0.5 block text-[9px] text-ink/52">{t(`checkout.${method}_time`)}</span>
                    </span>
                  </span>
                  <span className="text-[11px] text-ink/65">{method === 'standard' ? (standardUsd === 0 ? t('checkout.free') : formatPrice(standardUsd, standardCny, locale)) : formatPrice(expressUsd, expressCny, locale)}</span>
                </label>
              ))}
            </div>
          </section>

          <section className="mt-9">
            <h2 className="border-b border-ink/12 pb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/55">{t('checkout.payment')}</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2"><label htmlFor="card-number" className={labelClass}>{t('checkout.card')}</label><input id="card-number" inputMode="numeric" autoComplete="cc-number" value={form.cardNumber} onChange={(e) => setField('cardNumber', formatCard(e.target.value))} placeholder={t('checkout.card_placeholder')} className={inputClass} /></div>
              <div><label htmlFor="expiry" className={labelClass}>{t('checkout.expiry')}</label><input id="expiry" inputMode="numeric" autoComplete="cc-exp" value={form.expiry} onChange={(e) => setField('expiry', formatExpiry(e.target.value))} placeholder={t('checkout.expiry_placeholder')} className={inputClass} /></div>
              <div><label htmlFor="cvc" className={labelClass}>{t('checkout.cvc')}</label><input id="cvc" inputMode="numeric" autoComplete="cc-csc" value={form.cvc} onChange={(e) => setField('cvc', e.target.value.replace(/\D/g, '').slice(0, 4))} placeholder={t('checkout.cvc_placeholder')} className={inputClass} /></div>
              <div className="sm:col-span-2"><label htmlFor="name-on-card" className={labelClass}>{t('checkout.name_on_card')}</label><input id="name-on-card" autoComplete="cc-name" value={form.nameOnCard} onChange={(e) => setField('nameOnCard', e.target.value)} className={inputClass} /></div>
            </div>
            <p className="mt-4 border border-ink/10 bg-sand/45 px-4 py-3 text-[9px] leading-5 text-ink/55">{t('checkout.demo_notice')}</p>
          </section>

          <button type="submit" disabled={submitting} className="mt-8 flex h-14 w-full items-center justify-center rounded-full bg-ink text-[10px] font-semibold uppercase tracking-[0.2em] text-parchment transition hover:bg-wine disabled:opacity-50">
            {submitting ? t('checkout.processing') : t('checkout.place_order')} {!submitting && <ArrowRight size={14} className="ml-3" />}
          </button>
          <p className="mt-4 text-center text-[9px] text-ink/50">{t('checkout.secure_note')}</p>
        </form>

        <aside>
          <div className="sticky top-28 border border-ink/12 bg-sand/30 p-6 sm:p-8">
            <h2 className="font-display text-3xl">{t('checkout.order_summary')}</h2>
            <div className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
              {items.map((item) => (
                <div key={`${item.product.id}-${item.colorway.id}`} className="flex gap-4 py-4">
                  <div className="w-16 shrink-0"><ScarfArt pattern={item.product.pattern} palette={item.colorway.palette} className="aspect-square" showBrand={false} /></div>
                  <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
                    <div>
                      <p className="truncate font-display text-lg">{localize(item.product.name, locale)}</p>
                      <p className="mt-1 text-[8px] uppercase tracking-[0.12em] text-ink/52">{localize(item.colorway.name, locale)} · ×{item.line.quantity}</p>
                    </div>
                    <p className="shrink-0 text-[11px] text-ink/65">{formatPrice(item.product.priceUsd * item.line.quantity, item.product.priceCny * item.line.quantity, locale)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-2.5 text-[11px]">
              <div className="flex justify-between"><span className="text-ink/55">{t('common.subtotal')}</span><span>{formatPrice(subtotalUsd, subtotalCny, locale)}</span></div>
              <div className="flex justify-between"><span className="text-ink/55">{t('common.shipping')}</span><span>{shipping === 0 ? t('checkout.free') : formatPrice(shippingUsd, shippingCny, locale)}</span></div>
              <div className="flex justify-between border-t border-ink/10 pt-3 text-[10px] uppercase tracking-[0.12em]"><span>{t('common.total')}</span><span className="font-display text-2xl normal-case tracking-normal">{formatPrice(totalUsd, totalCny, locale)}</span></div>
            </div>
            <p className="mt-3 text-[8px] leading-4 text-ink/50">{t('checkout.secure_note')}</p>
          </div>
        </aside>
      </div>
    </div>
  )
}
