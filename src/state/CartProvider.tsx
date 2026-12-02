import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { CartContext } from '@/state/cart-context'
import { getProductById } from '@/data/products'
import { safeRead, safeWrite } from '@/lib/utils'
import type { CartLine } from '@/types'

const CART_KEY = 'maison-elan-cart'
const WISHLIST_KEY = 'maison-elan-wishlist'

function validLines(value: unknown): CartLine[] {
  if (!Array.isArray(value)) return []
  return value.filter((line): line is CartLine => {
    if (!line || typeof line !== 'object') return false
    const candidate = line as Partial<CartLine>
    return typeof candidate.productId === 'string' && typeof candidate.colorwayId === 'string' && typeof candidate.quantity === 'number' && candidate.quantity > 0
  })
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(() => validLines(safeRead(CART_KEY, [])))
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const stored = safeRead<string[]>(WISHLIST_KEY, [])
    return Array.isArray(stored) ? stored.filter((id) => typeof id === 'string') : []
  })

  useEffect(() => safeWrite(CART_KEY, lines), [lines])
  useEffect(() => safeWrite(WISHLIST_KEY, wishlist), [wishlist])

  const value = useMemo(() => {
    const add = (productId: string, colorwayId: string, quantity = 1) => {
      setLines((current) => {
        const existing = current.find((line) => line.productId === productId && line.colorwayId === colorwayId)
        if (existing) {
          return current.map((line) =>
            line.productId === productId && line.colorwayId === colorwayId
              ? { ...line, quantity: Math.min(10, line.quantity + quantity) }
              : line,
          )
        }
        return [...current, { productId, colorwayId, quantity: Math.min(10, quantity) }]
      })
    }

    const setQuantity = (productId: string, colorwayId: string, quantity: number) => {
      if (quantity <= 0) {
        setLines((current) => current.filter((line) => !(line.productId === productId && line.colorwayId === colorwayId)))
        return
      }
      setLines((current) =>
        current.map((line) =>
          line.productId === productId && line.colorwayId === colorwayId
            ? { ...line, quantity: Math.min(10, quantity) }
            : line,
        ),
      )
    }

    const remove = (productId: string, colorwayId: string) => {
      setLines((current) => current.filter((line) => !(line.productId === productId && line.colorwayId === colorwayId)))
    }

    const clear = () => setLines([])
    const toggleWishlist = (productId: string) => {
      setWishlist((current) => (current.includes(productId) ? current.filter((id) => id !== productId) : [...current, productId]))
    }

    const totals = lines.reduce(
      (acc, line) => {
        const product = getProductById(line.productId)
        if (!product) return acc
        acc.usd += product.priceUsd * line.quantity
        acc.cny += product.priceCny * line.quantity
        acc.count += line.quantity
        return acc
      },
      { usd: 0, cny: 0, count: 0 },
    )

    return {
      lines,
      wishlist,
      add,
      setQuantity,
      remove,
      clear,
      toggleWishlist,
      isWishlisted: (productId: string) => wishlist.includes(productId),
      count: totals.count,
      subtotalUsd: totals.usd,
      subtotalCny: totals.cny,
    }
  }, [lines, wishlist])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
