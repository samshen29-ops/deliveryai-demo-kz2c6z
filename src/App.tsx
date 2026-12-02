import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { CartDrawer } from '@/components/CartDrawer'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { SearchOverlay } from '@/components/SearchOverlay'
import { useHashRoute } from '@/hooks/useHashRoute'
import { useLocale } from '@/hooks/useLocale'
import { AtelierPage } from '@/pages/AtelierPage'
import { ArticlePage } from '@/pages/ArticlePage'
import { CartPage } from '@/pages/CartPage'
import { CarePage } from '@/pages/CarePage'
import { CheckoutPage } from '@/pages/CheckoutPage'
import { ConfirmationPage } from '@/pages/ConfirmationPage'
import { HomePage } from '@/pages/HomePage'
import { JournalPage } from '@/pages/JournalPage'
import { LegalPage } from '@/pages/LegalPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { ProductPage } from '@/pages/ProductPage'
import { ShopPage, WishlistPage } from '@/pages/ShopPage'
import { CartProvider } from '@/state/CartProvider'

function Site() {
  const { route } = useHashRoute()
  const { t, i18n } = useLocale()
  const [searchOpen, setSearchOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState(false)

  useEffect(() => {
    document.documentElement.lang = i18n.language === 'zh' ? 'zh-CN' : 'en'
  }, [i18n.language])

  useEffect(() => {
    const onAdded = () => {
      setToast(true)
      window.setTimeout(() => setToast(false), 3200)
    }
    window.addEventListener('maison:added', onAdded)
    return () => window.removeEventListener('maison:added', onAdded)
  }, [])

  const minimalFooter = route.name === 'checkout' || route.name === 'confirmation'

  let page
  switch (route.name) {
    case 'home': page = <HomePage />; break
    case 'shop': page = <ShopPage collection={route.collection} />; break
    case 'product': page = <ProductPage slug={route.slug} onOpenCart={() => setCartOpen(true)} />; break
    case 'atelier': page = <AtelierPage />; break
    case 'journal': page = <JournalPage />; break
    case 'article': page = <ArticlePage slug={route.slug} />; break
    case 'wishlist': page = <WishlistPage />; break
    case 'cart': page = <CartPage />; break
    case 'checkout': page = <CheckoutPage />; break
    case 'care': page = <CarePage />; break
    case 'privacy': page = <LegalPage kind="privacy" />; break
    case 'terms': page = <LegalPage kind="terms" />; break
    case 'confirmation': page = <ConfirmationPage orderId={route.orderId} />; break
    default: page = <NotFoundPage />
  }

  return (
    <div className="min-h-screen bg-parchment">
      <a href="#main-content" className="sr-only z-[999] bg-ink px-4 py-3 text-parchment focus:not-sr-only focus:fixed focus:left-4 focus:top-4">{t('common.skip')}</a>
      <Header route={route} onOpenSearch={() => setSearchOpen(true)} onOpenCart={() => setCartOpen(true)} />
      <main id="main-content" tabIndex={-1}>
        <div key={route.path} className="animate-page">{page}</div>
      </main>
      {!minimalFooter && <Footer />}

      <SearchOverlay open={searchOpen} onOpenChange={setSearchOpen} />
      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />

      <div
        className={`fixed bottom-5 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-4 rounded-full bg-ink py-2 pl-5 pr-2 text-parchment shadow-[0_16px_50px_rgba(31,28,22,0.3)] transition-all duration-500 ${toast ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-5 opacity-0'}`}
        role="status"
        aria-live="polite"
        aria-hidden={!toast}
      >
        <span className="text-[9px] font-semibold uppercase tracking-[0.15em]">{t('common.added_to_bag')}</span>
        <button type="button" onClick={() => { setToast(false); setCartOpen(true) }} className="flex h-8 items-center gap-1 rounded-full bg-parchment px-3.5 text-[8px] font-semibold uppercase tracking-[0.13em] text-ink">
          {t('common.view_bag')} <ArrowRight size={11} />
        </button>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <CartProvider>
      <Site />
    </CartProvider>
  )
}
