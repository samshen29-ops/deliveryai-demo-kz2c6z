import { ArrowUpRight } from 'lucide-react'
import { Link } from '@/components/Link'
import { Newsletter } from '@/components/Newsletter'
import { useLocale } from '@/hooks/useLocale'

export function Footer() {
  const { t } = useLocale()
  return (
    <footer className="bg-ink text-parchment">
      <div className="mx-auto max-w-[1600px] px-5 pb-8 pt-16 sm:px-8 lg:px-10 lg:pt-20">
        <div className="grid gap-12 border-b border-parchment/15 pb-14 lg:grid-cols-[1.2fr_.7fr_.7fr_1.2fr] lg:gap-10">
          <div>
            <Link to="/" className="font-display text-3xl tracking-[0.18em] text-parchment">MAISON ÉLAN</Link>
            <p className="mt-5 max-w-xs text-[13px] leading-6 text-parchment/55">{t('footer.statement')}</p>
            <p className="mt-7 text-[9px] uppercase tracking-[0.22em] text-parchment/35">{t('brand.est')} · {t('brand.city')}</p>
          </div>
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-parchment/40">{t('footer.shop')}</p>
            <ul className="mt-5 space-y-3 text-[12px] text-parchment/70">
              <li><Link to="/shop" className="hover:text-parchment">{t('common.all')}</Link></li>
              <li><Link to="/shop?collection=new" className="hover:text-parchment">{t('common.new')}</Link></li>
              <li><Link to="/shop?collection=limited" className="hover:text-parchment">{t('common.limited')}</Link></li>
              <li><Link to="/wishlist" className="hover:text-parchment">{t('common.wishlist')}</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-parchment/40">{t('footer.maison')}</p>
            <ul className="mt-5 space-y-3 text-[12px] text-parchment/70">
              <li><Link to="/atelier" className="hover:text-parchment">{t('common.atelier')}</Link></li>
              <li><Link to="/journal" className="hover:text-parchment">{t('common.journal')}</Link></li>
              <li><Link to="/care" className="hover:text-parchment">{t('footer.care')}</Link></li>
              <li><a href="mailto:bonjour@maisonelan.com" className="hover:text-parchment">{t('footer.contact')}</a></li>
            </ul>
          </div>
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-parchment/40">{t('footer.newsletter')}</p>
            <p className="mt-5 max-w-sm text-[12px] leading-6 text-parchment/55">{t('footer.newsletter_note')}</p>
            <Newsletter compact dark className="mt-3" />
            <div className="mt-6 flex gap-5 text-[10px] uppercase tracking-[0.14em] text-parchment/45">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-parchment">{t('footer.instagram')} <ArrowUpRight size={10} /></a>
              <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-parchment">{t('footer.pinterest')} <ArrowUpRight size={10} /></a>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-[9px] uppercase tracking-[0.13em] text-parchment/30 sm:flex-row sm:items-center sm:justify-between">
          <p>{t('footer.copyright')}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link to="/privacy" className="hover:text-parchment/60">{t('footer.privacy')}</Link>
            <Link to="/terms" className="hover:text-parchment/60">{t('footer.terms')}</Link>
            <Link to="/care" className="hover:text-parchment/60">{t('footer.shipping')}</Link>
          </div>
          <p className="normal-case tracking-normal text-parchment/25">{t('footer.credit')}</p>
        </div>
        <p className="mt-3 text-[8px] uppercase tracking-[0.18em] text-parchment/20">Visa · Mastercard · American Express · Apple Pay</p>
      </div>
    </footer>
  )
}
