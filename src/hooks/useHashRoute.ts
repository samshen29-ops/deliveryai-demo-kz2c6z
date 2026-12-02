import { useCallback, useEffect, useState } from 'react'

export type Route =
  | { name: 'home'; path: '/' }
  | { name: 'shop'; path: '/shop'; collection?: string }
  | { name: 'product'; path: string; slug: string }
  | { name: 'atelier'; path: '/atelier' }
  | { name: 'journal'; path: '/journal' }
  | { name: 'article'; path: string; slug: string }
  | { name: 'wishlist'; path: '/wishlist' }
  | { name: 'cart'; path: '/cart' }
  | { name: 'checkout'; path: '/checkout' }
  | { name: 'care'; path: '/care' }
  | { name: 'privacy'; path: '/privacy' }
  | { name: 'terms'; path: '/terms' }
  | { name: 'confirmation'; path: string; orderId: string }
  | { name: 'notfound'; path: string }

function currentHash() {
  const hash = window.location.hash.replace(/^#/, '')
  return hash.startsWith('/') ? hash : hash ? `/${hash}` : '/'
}

function parse(pathWithQuery: string): Route {
  const [rawPath, queryString = ''] = pathWithQuery.split('?')
  const path = rawPath.replace(/\/+$/, '') || '/'
  const query = new URLSearchParams(queryString)

  if (path === '/') return { name: 'home', path: '/' }
  if (path === '/shop') return { name: 'shop', path: '/shop', collection: query.get('collection') ?? undefined }
  if (path.startsWith('/products/')) {
    const slug = decodeURIComponent(path.slice('/products/'.length))
    return { name: 'product', path, slug }
  }
  if (path === '/atelier') return { name: 'atelier', path: '/atelier' }
  if (path === '/journal') return { name: 'journal', path: '/journal' }
  if (path.startsWith('/journal/')) {
    const slug = decodeURIComponent(path.slice('/journal/'.length))
    return { name: 'article', path, slug }
  }
  if (path === '/wishlist') return { name: 'wishlist', path: '/wishlist' }
  if (path === '/cart') return { name: 'cart', path: '/cart' }
  if (path === '/checkout') return { name: 'checkout', path: '/checkout' }
  if (path === '/care') return { name: 'care', path: '/care' }
  if (path === '/privacy') return { name: 'privacy', path: '/privacy' }
  if (path === '/terms') return { name: 'terms', path: '/terms' }
  if (path.startsWith('/order/')) {
    const orderId = decodeURIComponent(path.slice('/order/'.length))
    return { name: 'confirmation', path, orderId }
  }
  return { name: 'notfound', path }
}

export function useHashRoute() {
  const [route, setRoute] = useState<Route>(() => parse(currentHash()))

  useEffect(() => {
    const onChange = () => {
      const pathWithQuery = currentHash()
      setRoute(parse(pathWithQuery))
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', onChange)
    if (!window.location.hash) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#/`)
    }
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  const navigate = useCallback((to: string) => {
    const normalized = to.startsWith('/') ? to : `/${to}`
    if (currentHash() === normalized) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    window.location.hash = normalized
  }, [])

  return { route, navigate }
}
