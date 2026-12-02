import { useEffect } from 'react'

interface SeoInput {
  title: string
  description: string
  path?: string
  image?: string
  type?: 'website' | 'article' | 'product'
  product?: {
    name: string
    description: string
    price: number
    currency: string
    availability?: string
    image?: string
  }
}

function setMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

export function useSeo({ title, description, path = '', image, type = 'website', product }: SeoInput) {
  useEffect(() => {
    document.title = title
    setMeta('meta[name="description"]', 'name', 'description', description)
    setMeta('meta[property="og:title"]', 'property', 'og:title', title)
    setMeta('meta[property="og:description"]', 'property', 'og:description', description)
    setMeta('meta[property="og:type"]', 'property', 'og:type', type)
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image')
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title)
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description)
    const origin = window.location.origin
    const canonical = `${origin}${window.location.pathname}#${path}`
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = canonical
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonical)
    if (image) {
      const imageUrl = new URL(image, window.location.href).href
      setMeta('meta[property="og:image"]', 'property', 'og:image', imageUrl)
      setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', imageUrl)
    }

    const scriptId = 'product-structured-data'
    document.getElementById(scriptId)?.remove()
    if (product) {
      const script = document.createElement('script')
      script.id = scriptId
      script.type = 'application/ld+json'
      script.text = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        description: product.description,
        image: product.image ? new URL(product.image, window.location.href).href : undefined,
        brand: { '@type': 'Brand', name: 'Maison Élan' },
        offers: {
          '@type': 'Offer',
          priceCurrency: product.currency,
          price: product.price,
          availability: `https://schema.org/${product.availability ?? 'InStock'}`,
        },
      })
      document.head.appendChild(script)
    }
    return () => {
      document.getElementById(scriptId)?.remove()
    }
  }, [title, description, path, image, type, product])
}
