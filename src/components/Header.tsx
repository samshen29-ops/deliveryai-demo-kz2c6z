import { useEffect, useState } from 'react'
import { ChevronDown, Heart, Menu, Search, ShoppingBag } from 'lucide-react'
import { Link } from '@/components/Link'
import { ScarfArt } from '@/components/ScarfArt'
import { Sheet } from '@/components/Sheet'
import { useCart } from '@/hooks/useCart'
import { useLocale } from '@/hooks/useLocale'
import { products } from '@/data/products'
import { cn } from '@/lib/utils'
import type { Route } from '@/hooks/useHashRoute'

interface HeaderProps {
  route: Route
  onOpenSearch: () => void
  onOpenCart: () => void
}

export function Header({ route, onOpenSearch, onOpenCart }: HeaderProps) {
  const { t, i18n, isZh } = useLocale()
  const { count } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [announcement, setAnnouncement] = useState(0)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const timer = window.setInterval(() => setAnnouncement((current) => (current + 1) % 3), 5200)
    return () => window.clearInterval(timer)
  }, [])

  const toggleLanguage = () => {
    const next = isZh ? 'en' : 'zh'
    void i18n.changeLanguage(next)
    try {
      localStorage.setItem('i18nextLng', next)
    } catch {
      // Storage can be unavailable; the active language still changes for this session.
    }
  }

  const leftNav = [
    { label: t('common.shop'), to: '/shop', names: ['shop', 'product', 'wishlist'] },
  ]
  const rightNav = [
    { label: t('common.atelier'), to: '/atelier', names: ['atelier'] },
    { label: t('common.journal'), to: '/journal', names: ['journal', 'article'] },
    { label: t('footer.care'), to: '/care', names: ['care'] },
  ]

  const announcementMessages = [t('announcement.a'), t('announcement.b'), t('announcement.c')]
  const active = (names: string[]) => names.includes(route.name)

  return (
    <>
      <div className="relative z-50 bg-ink text-parchment">
        <div className="mx-auto flex h-8 max-w-[1600px] items-center justify-center px-4">
          <p key={announcement} className="animate-announce text-center text-[9px] font-medium uppercase tracking-[0.2em] text-parchment/85">
            {announcementMessages[announcement]}
          </p>
        </div>
      </div>
      <header className={cn('sticky top-0 z-50 border-b border-ink/10 bg-parchment/95 backdrop-blur-md transition-all duration-500', scrolled ? 'shadow-[0_8px_30px_rgba(31,28,22,0.04)]' : '')}>
        <div className={cn('mx-auto grid max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-4 transition-all duration-500 sm:px-6 lg:px-10', scrolled ? 'h-[68px]' : 'h-[82px]')}>
          <div className="flex items-center gap-6">
            <button type="button" onClick={() => setMenuOpen(true)} className="flex h-10 w-10 items-center justify-center xl:hidden" aria-label={t('common.menu')}>
              <Menu size={21} strokeWidth={1.4} />
            </button>
            <nav className="hidden items-center gap-7 xl:flex" aria-label="Primary">
              {leftNav.map((item) => (
                <Link key={item.to} to={item.to} aria-current={active(item.names) ? 'page' : undefined} className={cn('nav-link', active(item.names) && 'nav-link-active')}>{item.label}</Link>
              ))}
              <div className="group relative">
                <Link to="/shop" className="nav-link flex items-center gap-1.5">
                  {t('common.collections')} <ChevronDown size={12} className="transition-transform group-hover:rotate-180" />
                </Link>
                <div className="invisible absolute left-1/2 top-full w-[420px] -translate-x-1/2 pt-5 opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="border border-ink/10 bg-parchment p-3 shadow-[0_24px_60px_rgba(31,28,22,0.13)]">
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { to: '/shop?collection=signature', label: t('common.signature'), product: products[0] },
                        { to: '/shop?collection=new', label: t('common.new'), product: products[1] },
                        { to: '/shop?collection=limited', label: t('common.limited'), product: products[4] },
                      ].map((item) => (
                        <Link key={item.to} to={item.to} className="group/card block p-2 transition hover:bg-ink/[0.035]">
                          <ScarfArt pattern={item.product.pattern} palette={item.product.colorways[0].palette} className="aspect-square" showBrand={false} />
                          <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.16em] text-ink/65">{item.label}</p>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-2 border-t border-ink/10 px-3 pb-2 pt-4">
                      <Link to="/shop" className="text-[10px] uppercase tracking-[0.16em] text-wine hover:underline">{t('common.view_all')} →</Link>
                    </div>
                  </div>
                </div>
              </div>
              {rightNav.map((item) => (
                <Link key={item.to} to={item.to} aria-current={active(item.names) ? 'page' : undefined} className={cn('nav-link', active(item.names) && 'nav-link-active')}>{item.label}</Link>
              ))}
            </nav>
          </div>

          <Link to="/" className="group text-center" aria-label="Maison Élan home">
            <span className="block whitespace-nowrap font-display text-[22px] leading-none tracking-[0.22em] text-ink sm:text-[26px]">MAISON ÉLAN</span>
            <span className="mt-1.5 block text-[7px] font-medium uppercase tracking-[0.38em] text-ink/55">Paris · Como</span>
          </Link>

          <div className="flex items-center justify-end gap-1 sm:gap-2">
            <button type="button" onClick={onOpenSearch} className="hidden h-10 items-center gap-2 px-3 text-[10px] font-medium uppercase tracking-[0.15em] text-ink/70 transition hover:text-ink xl:flex" aria-label={t('common.search')}>
              <Search size={16} strokeWidth={1.4} /> {t('common.search')}
            </button>
            <button type="button" onClick={onOpenSearch} className="hidden h-10 w-10 items-center justify-center sm:flex xl:hidden" aria-label={t('common.search')}>
              <Search size={19} strokeWidth={1.4} />
            </button>
            <button type="button" onClick={toggleLanguage} className="hidden h-10 min-w-10 items-center justify-center px-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-ink/65 transition hover:text-ink sm:flex" aria-label={t('common.language')}>
              {isZh ? 'EN' : '中文'}
            </button>
            <Link to="/wishlist" className="relative hidden h-10 w-10 items-center justify-center sm:flex" aria-label={t('common.wishlist')}>
              <Heart size={19} strokeWidth={1.4} />
            </Link>
            <button type="button" onClick={onOpenCart} className="relative flex h-10 w-10 items-center justify-center" aria-label={`${t('common.bag')}${count ? `, ${count}` : ''}`}>
              <ShoppingBag size={19} strokeWidth={1.4} />
              {count > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-wine px-1 text-[8px] font-semibold text-parchment">{count}</span>
              )}
            </button>
          </div>
        </div>
      </header>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen} title={t('common.menu')} side="left" hideHeader className="bg-ink text-parchment">
        <div className="flex h-full flex-col p-6">
          <div className="flex items-center justify-between">
            <Link to="/" onClick={(event) => { event.preventDefault(); window.location.hash = '/'; setMenuOpen(false) }} className="font-display text-2xl tracking-[0.2em] text-parchment">MAISON ÉLAN</Link>
            <button type="button" onClick={() => setMenuOpen(false)} className="flex h-10 w-10 items-center justify-center rounded-full border border-parchment/20" aria-label={t('common.close')}>
              <span className="text-lg">×</span>
            </button>
          </div>
          <nav className="mt-14 flex flex-col" aria-label="Mobile">
            {[
              { label: t('common.shop'), to: '/shop', names: ['shop', 'product', 'wishlist', 'cart', 'checkout', 'confirmation'] },
              { label: t('common.atelier'), to: '/atelier', names: ['atelier'] },
              { label: t('common.journal'), to: '/journal', names: ['journal', 'article'] },
              { label: t('common.wishlist'), to: '/wishlist', names: ['wishlist'] },
              { label: t('footer.care'), to: '/care', names: ['care', 'privacy', 'terms'] },
            ].map((item, index) => (
              <Link key={item.to} to={item.to} aria-label={item.label} aria-current={active([item.names[0]]) ? 'page' : undefined} onClick={(event) => { event.preventDefault(); window.location.hash = item.to; setMenuOpen(false) }} className="border-b border-parchment/15 py-4 font-display text-3xl text-parchment/90 transition hover:text-parchment">
                <span aria-hidden="true" className="mr-3 align-middle text-[9px] font-sans tracking-[0.16em] text-parchment/30">0{index + 1}</span>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-10 flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-parchment/50">
            <button type="button" onClick={toggleLanguage} className="transition hover:text-parchment">{isZh ? 'English' : '中文'}</button>
            <button type="button" onClick={() => { setMenuOpen(false); onOpenSearch() }} className="flex items-center gap-2 transition hover:text-parchment"><Search size={14} /> {t('common.search')}</button>
          </div>
          <div className="mt-auto flex items-center gap-3 border-t border-parchment/15 pt-5">
            <ScarfArt pattern="garden" palette={products[0].colorways[0].palette} className="h-14 w-14" showBrand={false} />
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-parchment/85">{t('brand.tagline')}</p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-parchment/35">{t('brand.city')}</p>
            </div>
          </div>
        </div>
      </Sheet>
    </>
  )
}
