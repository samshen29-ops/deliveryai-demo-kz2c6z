import { useLocale } from '@/hooks/useLocale'
import { useSeo } from '@/hooks/useSeo'

type LegalKind = 'privacy' | 'terms'

const content = {
  privacy: {
    eyebrow: { en: 'Privacy', zh: '隐私政策' },
    title: { en: 'Your privacy, held lightly.', zh: '轻拿轻放的隐私。' },
    intro: {
      en: 'This concept storefront keeps only what is needed to make the demonstration work. Nothing is sent to a server, sold, or shared.',
      zh: '这个概念独立站只保留让演示正常工作所必需的信息。任何内容都不会被发送至服务器、出售或共享。',
    },
    sections: [
      {
        title: { en: 'What we store', zh: '我们保存什么' },
        body: {
          en: 'Your selected language, shopping bag, wishlist, newsletter preference, and most recent demonstration order are stored in your browser using localStorage. Payment card details are never stored.',
          zh: '您选择的语言、购物袋、心愿单、订阅偏好以及最近一次演示订单会通过 localStorage 保存在浏览器中。支付卡信息绝不会被保存。',
        },
      },
      {
        title: { en: 'How it is used', zh: '如何使用' },
        body: {
          en: 'This information is used only to restore your browsing experience and to display a demonstration order confirmation. There are no analytics scripts, advertising pixels, or third-party trackers on this site.',
          zh: '这些信息仅用于恢复您的浏览体验并显示演示订单确认。本站不包含分析脚本、广告像素或第三方追踪器。',
        },
      },
      {
        title: { en: 'Your choices', zh: '您的选择' },
        body: {
          en: 'You can clear this information at any time by clearing your browser storage for this site. Because no personal data leaves your browser, there is no separate deletion request to make.',
          zh: '您可以随时通过清除本站的浏览器存储来删除这些信息。由于没有个人数据离开您的浏览器，因此无需另行提交删除请求。',
        },
      },
      {
        title: { en: 'Questions', zh: '问题' },
        body: {
          en: 'For any question about this demonstration, write to bonjour@maisonelan.com.',
          zh: '如对这个演示有任何疑问，请写信至 bonjour@maisonelan.com。',
        },
      },
    ],
  },
  terms: {
    eyebrow: { en: 'Terms', zh: '使用条款' },
    title: { en: 'A few gentle conditions.', zh: '几点温和的约定。' },
    intro: {
      en: 'Maison Élan is a fictional maison presented as a concept storefront. By browsing, you accept the following demonstration terms.',
      zh: 'Maison Élan 是一个以概念独立站形式呈现的虚构品牌。浏览本站即表示您接受以下演示条款。',
    },
    sections: [
      {
        title: { en: 'A concept, not a shop', zh: '概念，而非真实商店' },
        body: {
          en: 'All products, prices, stories, and availability are fictional. Placing an order creates a local demonstration record only. No payment is taken and no goods will be shipped.',
          zh: '所有产品、价格、故事与库存均为虚构。提交订单只会在本地生成演示记录，不会产生扣款，也不会发货。',
        },
      },
      {
        title: { en: 'Intellectual property', zh: '知识产权' },
        body: {
          en: 'The Maison Élan name, product names, written stories, and scarf artwork are created for this demonstration. Photography is sourced from Pexels under its license. Please do not represent this site as an operating commercial brand.',
          zh: 'Maison Élan 名称、产品名称、文字故事与丝巾图案均为本演示创作。摄影素材来自 Pexels 并在其许可下使用。请勿将本站作为真实运营的商业品牌进行展示。',
        },
      },
      {
        title: { en: 'Accuracy', zh: '准确性' },
        body: {
          en: 'We have taken care with the presentation, but the site is provided as-is for demonstration purposes, without warranties of availability or fitness for a particular purpose.',
          zh: '我们已尽力完善呈现，但本站仅按现状提供用于演示，不对可用性或特定用途适用性作出保证。',
        },
      },
      {
        title: { en: 'Contact', zh: '联系' },
        body: {
          en: 'Questions about these terms can be sent to bonjour@maisonelan.com.',
          zh: '如对这些条款有疑问，请写信至 bonjour@maisonelan.com。',
        },
      },
    ],
  },
} as const

export function LegalPage({ kind }: { kind: LegalKind }) {
  const { t, locale } = useLocale()
  const page = content[kind]
  useSeo({
    title: `${page.eyebrow[locale]} — Maison Élan`,
    description: page.intro[locale],
    path: `/${kind}`,
  })

  return (
    <div>
      <section className="bg-sand/35">
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
          <p className="eyebrow">{page.eyebrow[locale]}</p>
          <h1 className="mt-7 max-w-3xl font-display text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.9] tracking-[-0.04em]">{page.title[locale]}</h1>
          <p className="mt-7 max-w-2xl text-[14px] leading-7 text-ink/60">{page.intro[locale]}</p>
        </div>
      </section>
      <section className="mx-auto max-w-[1000px] px-5 py-14 sm:px-8 lg:py-20">
        <p className="text-[9px] uppercase tracking-[0.16em] text-ink/50">{locale === 'zh' ? '最后更新：2026 年 12 月' : 'Last updated: December 2026'}</p>
        <div className="mt-8 divide-y divide-ink/12 border-y border-ink/12">
          {page.sections.map((section, index) => (
            <article key={section.title.en} className="grid gap-4 py-8 sm:grid-cols-[.38fr_.62fr] sm:gap-8">
              <div className="flex items-start gap-3">
                <span className="mt-1 text-[8px] tracking-[0.12em] text-wine">0{index + 1}</span>
                <h2 className="font-display text-2xl leading-tight">{section.title[locale]}</h2>
              </div>
              <p className="text-[13px] leading-7 text-ink/58">{section.body[locale]}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-[9px] uppercase tracking-[0.14em] text-ink/55">{t('footer.copyright')}</p>
      </section>
    </div>
  )
}
