import { Link } from '@/components/Link'
import { useLocale } from '@/hooks/useLocale'
import { useSeo } from '@/hooks/useSeo'

export function NotFoundPage() {
  const { t } = useLocale()
  useSeo({ title: `Page not found — Maison Élan`, description: t('notfound.text'), path: '/' })
  return (
    <div className="mx-auto flex min-h-[70svh] max-w-3xl flex-col items-center justify-center px-5 py-20 text-center">
      <p className="eyebrow justify-center">{t('notfound.eyebrow')}</p>
      <p className="mt-8 font-display text-[9rem] leading-none text-ink/10">404</p>
      <h1 className="-mt-7 font-display text-4xl sm:text-5xl">{t('notfound.title')}</h1>
      <p className="mt-5 max-w-md text-sm leading-7 text-ink/50">{t('notfound.text')}</p>
      <Link to="/shop" className="mt-8 inline-flex h-13 items-center rounded-full bg-ink px-8 text-[10px] font-semibold uppercase tracking-[0.18em] text-parchment transition hover:bg-wine">{t('notfound.cta')}</Link>
    </div>
  )
}
