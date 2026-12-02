import { getProductById } from '@/data/products'
import type { CartLine, Colorway, Product } from '@/types'

export interface ExpandedCartLine {
  line: CartLine
  product: Product
  colorway: Colorway
}

export function expandCart(lines: CartLine[]): ExpandedCartLine[] {
  return lines.flatMap((line) => {
    const product = getProductById(line.productId)
    if (!product) return []
    const colorway = product.colorways.find((item) => item.id === line.colorwayId) ?? product.colorways[0]
    return [{ line, product, colorway }]
  })
}
