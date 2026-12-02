import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from '@/components/Link'
import { Newsletter } from '@/components/Newsletter'
import { ProductCard } from '@/components/ProductCard'
import { Reveal } from '@/components/Reveal'
import { ScarfArt } from '@/components/ScarfArt'
import { SectionHeading } from '@/components/SectionHeading'
import { featuredProducts, products } from '@/data/products'
import { journalArticles } from '@/data/journal'
import { useLocale } from '@/hooks/useLocale'
import { useSeo } from '@/hooks/useSeo'
import { localize } from '@/lib/utils'

export function HomePage() {
  const { t, locale } = useLocale()
  useSeo({
    title: locale === 'zh' ? 'Maison Élan — 把故事，印进丝绸' : 'Maison Élan — Silk scarves, painted in Paris, printed in Como',
    description: t('home.intro'),
    path: '/',
    image: './images/hero.webp',
  })

  const heroProduct = products[0]
  const collectionCards = [
    { product: products[1], title: t('home.collection_a_title'), text: t('home.collection_a_text'), to: '/shop?collection=new' },
    { product: products[0], title: t('home.collection_b_title'), text: t('home.collection_b_text'), to: '/shop?collection=signature' },
    { product: products[4], title: t('home.collection_c_title'), text: t('home.collection_c_text'), to: '/shop?collection=limited' },
  ]
  const knots = [
    { image: './images/portrait-red.webp', title: t('home.knot_a_title'), text: t('home.knot_a_text'), alt: t('home.knot_a_alt') },
    { image: './images/portrait-vintage.webp', title: t('home.knot_b_title'), text: t('home.knot_b_text'), alt: t('home.knot_b_alt') },
    { image: './images/editorial-scarf.webp', title: t('home.knot_c_title'), text: t('home.knot_c_text'), alt: t('home.knot_c_alt') },
  ]

  return (
    <div>
      <section className="relative overflow-hidden bg-parchment">
        <div className="mx-auto grid min-h-[calc(100svh-114px)] max-w-[1600px] grid-cols-1 lg:grid-cols-[1.02fr_.98fr]">
          <div className="relative z-10 flex flex-col justify-center px-5 pb-16 pt-14 sm:px-8 lg:px-10 lg:py-20 xl:px-16">
            <Reveal>
              <p className="eyebrow">{t('home.eyebrow')}</p>
              <h1 className="mt-7 font-display text-[clamp(4.5rem,9vw,9.4rem)] leading-[0.82] tracking-[-0.045em] text-ink">
                {t('home.title_a')}<br />
                {t('home.title_b')}<br />
                <em className="font-light italic text-wine">{t('home.title_c')}</em>
              </h1>
              <p className="mt-8 max-w-md text-[14px] leading-7 text-ink/58">{t('home.intro')}</p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link to="/shop" className="inline-flex h-13 items-center justify-center rounded-full bg-ink px-8 text-[10px] font-semibold uppercase tracking-[0.18em] text-parchment transition hover:bg-wine">
                  {t('home.cta')} <ArrowRight size={14} className="ml-3" />
                </Link>
                <Link to="/atelier" className="inline-flex h-13 items-center justify-center rounded-full border border-ink/25 px-8 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink transition hover:border-ink hover:bg-ink hover:text-parchment">
                  {t('home.cta_secondary')}
                </Link>
              </div>
              <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-ink/15 pt-5 text-[8px] font-semibold uppercase tracking-[0.18em] text-ink/52">
                <span>{t('home.meta_silk')}</span>
                <span>{t('home.meta_size')}</span>
                <span>{t('home.meta_finish')}</span>
              </div>
            </Reveal>
          </div>

          <Reveal className="relative min-h-[64svh] lg:min-h-0" delay={120}>
            <div className="absolute inset-0">
              <img src="./images/hero.webp" alt={t('home.hero_alt')} className="h-full w-full object-cover object-[50%_38%]" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-5 text-parchment sm:p-7">
              <div>
                <p className="text-[9px] uppercase tracking-[0.18em] text-parchment/70">{t('home.image_caption')}</p>
                <p className="mt-1 text-[8px] uppercase tracking-[0.16em] text-parchment/45">{t('home.image_note')}</p>
              </div>
              <Link to={`/products/${heroProduct.slug}`} className="flex h-11 w-11 items-center justify-center rounded-full border border-parchment/45 text-parchment backdrop-blur-sm transition hover:bg-parchment hover:text-ink" aria-label={localize(heroProduct.name, locale)}>
                <ArrowUpRight size={17} strokeWidth={1.5} />
              </Link>
            </div>
            <div className="absolute -left-10 bottom-14 hidden w-[210px] rotate-[-5deg] bg-parchment p-3 shadow-[0_28px_70px_rgba(31,28,22,0.25)] xl:block">
              <ScarfArt pattern={heroProduct.pattern} palette={heroProduct.colorways[0].palette} className="aspect-square" showBrand={false} />
              <div className="flex items-center justify-between px-1 pb-1 pt-3">
                <span className="text-[8px] uppercase tracking-[0.14em] text-ink/55">N° 01</span>
                <Link to={`/products/${heroProduct.slug}`} className="text-[8px] uppercase tracking-[0.14em] text-wine hover:underline">{t('common.discover')}</Link>
              </div>
            </div>
          </Reveal>
        </div>
        <div className="hidden items-center justify-center gap-3 pb-7 text-[8px] uppercase tracking-[0.2em] text-ink/55 lg:flex">
          <ArrowDown size={12} /> {t('home.scroll')}
        </div>
      </section>

      <section className="bg-ink text-parchment">
        <div className="mx-auto grid max-w-[1600px] grid-cols-2 divide-x divide-parchment/15 lg:grid-cols-4">
          {[t('home.values_a'), t('home.values_b'), t('home.values_c'), t('home.values_d')].map((value, index) => (
            <div key={value} className="flex items-center justify-center gap-3 border-b border-parchment/15 px-4 py-5 text-center lg:border-b-0">
              <span className="text-[8px] text-parchment/30">0{index + 1}</span>
              <span className="text-[8px] font-semibold uppercase tracking-[0.17em] text-parchment/75 sm:text-[9px]">{value}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <Reveal>
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div>
              <SectionHeading eyebrow={t('home.featured_eyebrow')} title={t('home.featured_title')} className="max-w-3xl" />
              <p className="mt-6 max-w-xl text-[14px] leading-7 text-ink/55">{t('home.featured_intro')}</p>
            </div>
            <Link to="/shop" className="group flex shrink-0 items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/55 transition hover:text-ink">
              {t('common.view_all')} <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 transition group-hover:border-ink"><ArrowRight size={13} /></span>
            </Link>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product, index) => (
            <Reveal key={product.id} delay={index * 80}>
              <ProductCard product={product} index={index} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-sand">
        <div className="mx-auto grid max-w-[1600px] lg:grid-cols-2">
          <Reveal className="relative min-h-[500px] overflow-hidden lg:min-h-[720px]">
            <img src="./images/atelier.webp" alt={t('home.atelier_alt')} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 right-6 text-[9px] uppercase tracking-[0.16em] text-parchment/70 sm:left-8">{t('home.atelier_caption')}</p>
          </Reveal>
          <Reveal className="flex items-center px-5 py-16 sm:px-10 lg:px-16 lg:py-20 xl:px-24" delay={100}>
            <div className="max-w-lg">
              <SectionHeading eyebrow={t('home.story_eyebrow')} title={t('home.story_title')} intro={t('home.story_text')} />
              <Link to="/atelier" className="mt-8 inline-flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-ink transition hover:text-wine">
                {t('home.story_cta')} <ArrowRight size={14} />
              </Link>
              <blockquote className="mt-12 border-l border-wine/50 pl-6">
                <p className="font-display text-2xl leading-snug text-ink/85">“{t('home.quote')}”</p>
                <footer className="mt-4 text-[9px] uppercase tracking-[0.14em] text-ink/52">{t('home.quote_by')}</footer>
              </blockquote>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <Reveal>
          <SectionHeading eyebrow={t('home.collections_eyebrow')} title={t('home.collections_title')} intro={t('home.collections_intro')} align="center" />
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {collectionCards.map((card, index) => (
            <Reveal key={card.title} delay={index * 100}>
              <Link to={card.to} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden" style={{ background: `linear-gradient(160deg, ${card.product.colorways[0].palette.soft}, ${card.product.colorways[0].palette.bg})` }}>
                  <div className="absolute inset-0 opacity-25 texture-grain" />
                  <div className="absolute inset-[9%] transition-transform duration-700 ease-out group-hover:scale-105 group-hover:rotate-1">
                    <div className="scarf-fabric h-full w-full shadow-[0_30px_70px_rgba(31,28,22,0.22)]">
                      <ScarfArt pattern={card.product.pattern} palette={card.product.colorways[0].palette} className="h-full w-full" showBrand={false} />
                    </div>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 via-ink/35 to-transparent px-6 pb-6 pt-20 text-parchment">
                    <div className="flex items-end justify-between gap-3">
                      <div>
                        <p className="font-display text-3xl">{card.title}</p>
                        <p className="mt-2 max-w-[260px] text-[11px] leading-5 text-parchment/65">{card.text}</p>
                      </div>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-parchment/40 transition group-hover:bg-parchment group-hover:text-ink"><ArrowUpRight size={15} /></span>
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#e9dfd2]">
        <div className="absolute -right-24 top-10 hidden h-80 w-80 rounded-full border border-ink/10 lg:block" />
        <div className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
            <Reveal>
              <SectionHeading eyebrow={t('home.knot_eyebrow')} title={t('home.knot_title')} intro={t('home.knot_intro')} />
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-3">
              {knots.map((knot, index) => (
                <Reveal key={knot.title} delay={index * 90}>
                  <article className="group">
                    <div className="relative aspect-[3/4] overflow-hidden">
                      <img src={knot.image} alt={knot.alt} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                      <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-parchment/90 text-[9px] font-semibold">0{index + 1}</span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl">{knot.title}</h3>
                    <p className="mt-2 text-[11px] leading-5 text-ink/55">{knot.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow={t('home.journal_eyebrow')} title={t('home.journal_title')} className="max-w-3xl" />
            <Link to="/journal" className="flex shrink-0 items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/55 hover:text-ink">{t('home.journal_cta')} <ArrowRight size={13} /></Link>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {journalArticles.slice(0, 3).map((article, index) => (
            <Reveal key={article.slug} className={index === 0 ? 'lg:col-span-6' : 'lg:col-span-3'} delay={index * 80}>
              <Link to={`/journal/${article.slug}`} className="group block">
                <div className={index === 0 ? 'aspect-[16/10] overflow-hidden' : 'aspect-[4/5] overflow-hidden'}>
                  <img src={article.image} alt={localize(article.title, locale)} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="pt-4">
                  <p className="eyebrow !text-[8px]">{localize(article.category, locale)} · {localize(article.readTime, locale)}</p>
                  <h3 className={`mt-3 font-display leading-tight transition-colors group-hover:text-wine ${index === 0 ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}>{localize(article.title, locale)}</h3>
                  {index === 0 && <p className="mt-3 max-w-lg text-[12px] leading-6 text-ink/55">{localize(article.excerpt, locale)}</p>}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-ink/10 bg-parchment">
        <div className="mx-auto grid max-w-[1600px] items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:px-10 lg:py-20">
          <Reveal className="mx-auto w-full max-w-[300px] rotate-[-4deg]">
            <div className="scarf-fabric shadow-[0_28px_60px_rgba(31,28,22,0.18)]">
              <ScarfArt pattern={products[2].pattern} palette={products[2].colorways[0].palette} className="aspect-square" showBrand={false} />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Newsletter className="max-w-2xl" />
          </Reveal>
        </div>
      </section>
    </div>
  )
}
