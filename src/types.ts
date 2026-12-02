export type Locale = 'en' | 'zh'
export type Localized = { en: string; zh: string }

export type PatternName = 'garden' | 'riviera' | 'kyoto' | 'marrakech' | 'cartographer' | 'citrus'

export interface ScarfPalette {
  bg: string
  ink: string
  accent: string
  soft: string
}

export interface Colorway {
  id: string
  name: Localized
  hex: string
  palette: ScarfPalette
}

export type ProductCollection = 'signature' | 'new' | 'limited' | 'bestseller'

export interface Product {
  id: string
  slug: string
  name: Localized
  subtitle: Localized
  priceUsd: number
  priceCny: number
  collection: ProductCollection
  pattern: PatternName
  colorways: Colorway[]
  story: Localized
  inspiration: Localized
  notes: Localized[]
  image: string
  detailImage: string
  edition?: Localized
}

export interface CartLine {
  productId: string
  colorwayId: string
  quantity: number
}

export interface CartContextValue {
  lines: CartLine[]
  wishlist: string[]
  add: (productId: string, colorwayId: string, quantity?: number) => void
  setQuantity: (productId: string, colorwayId: string, quantity: number) => void
  remove: (productId: string, colorwayId: string) => void
  clear: () => void
  toggleWishlist: (productId: string) => void
  isWishlisted: (productId: string) => boolean
  count: number
  subtotalUsd: number
  subtotalCny: number
}

export interface JournalArticle {
  slug: string
  category: Localized
  title: Localized
  excerpt: Localized
  readTime: Localized
  image: string
  date: Localized
  paragraphs: Localized[]
  quote: Localized
  quoteBy: Localized
}
