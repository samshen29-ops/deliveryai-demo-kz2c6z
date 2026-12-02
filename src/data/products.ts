import type { Product } from '@/types'

export const products: Product[] = [
  {
    id: 'p-jardin',
    slug: 'le-jardin-de-minuit',
    name: { en: 'Le Jardin de Minuit', zh: '午夜花园' },
    subtitle: { en: 'A garden after dark', zh: '入夜之后的花园' },
    priceUsd: 245,
    priceCny: 1780,
    collection: 'signature',
    pattern: 'garden',
    image: './images/editorial-scarf.webp',
    detailImage: './images/portrait-vintage.webp',
    colorways: [
      {
        id: 'nuit',
        name: { en: 'Nuit', zh: '夜幕' },
        hex: '#133C31',
        palette: { bg: '#133C31', ink: '#EADFC8', accent: '#A84137', soft: '#A78C5C' },
      },
      {
        id: 'aube',
        name: { en: 'Aube', zh: '晨曦' },
        hex: '#E9D9CE',
        palette: { bg: '#E9D9CE', ink: '#3A5045', accent: '#A84137', soft: '#C6A86F' },
      },
    ],
    story: {
      en: 'Painted from memory after an evening walk through the Jardin des Plantes, when the last light had gone and the flowers seemed to close their eyes. Peonies, night jasmine, and a hidden gate, drawn in a single sitting.',
      zh: '灵感来自一次傍晚穿过巴黎植物园的记忆。最后一缕光隐去，花朵仿佛也合上了眼睛。牡丹、夜茉莉与一扇隐秘的门，在同一场夜色里被画下。',
    },
    inspiration: { en: 'Jardin des Plantes, Paris — 23:40', zh: '巴黎植物园 — 23:40' },
    notes: [
      { en: 'Night-blooming jasmine', zh: '夜茉莉' },
      { en: 'Peony & plum', zh: '牡丹与梅子' },
      { en: 'A gate left open', zh: '一扇未关的门' },
    ],
  },
  {
    id: 'p-riviera',
    slug: 'riviera-no-7',
    name: { en: 'Riviera N° 7', zh: '里维埃拉 7 号' },
    subtitle: { en: 'The long afternoon', zh: '漫长的午后' },
    priceUsd: 225,
    priceCny: 1640,
    collection: 'new',
    pattern: 'riviera',
    image: './images/lifestyle-yellow.webp',
    detailImage: './images/portrait-wind.webp',
    colorways: [
      {
        id: 'soleil',
        name: { en: 'Soleil', zh: '日光' },
        hex: '#E8D9AE',
        palette: { bg: '#E8D9AE', ink: '#1C3A5B', accent: '#D8623C', soft: '#F4EEDF' },
      },
      {
        id: 'bleu',
        name: { en: 'Bleu', zh: '海蓝' },
        hex: '#1E4B68',
        palette: { bg: '#1E4B68', ink: '#F2E9D4', accent: '#E3A33C', soft: '#9DBDD1' },
      },
    ],
    story: {
      en: 'A study of the light at 4pm on the Côte d’Azur: sun on painted shutters, a stripe of cobalt sea, and the geometry of a parasol. Bold enough for a white shirt, quiet enough for everything else.',
      zh: '描摹蔚蓝海岸下午四点的光：晒在百叶窗上的太阳、一条钴蓝海面，以及阳伞的影子。足够醒目，可以配一件白衬衫；也足够安静，能与其余一切相处。',
    },
    inspiration: { en: 'Saint-Jean-Cap-Ferrat — late August', zh: '圣让卡普费拉 — 八月末' },
    notes: [
      { en: 'Cobalt & sun yellow', zh: '钴蓝与日光黄' },
      { en: 'Painted shutters', zh: '手绘百叶窗' },
      { en: 'Salt on linen', zh: '亚麻上的盐粒' },
    ],
  },
  {
    id: 'p-kyoto',
    slug: 'kyoto-rain',
    name: { en: 'Kyoto Rain', zh: '京都雨' },
    subtitle: { en: 'A passing shower', zh: '一场过路雨' },
    priceUsd: 235,
    priceCny: 1700,
    collection: 'signature',
    pattern: 'kyoto',
    image: './images/portrait-blue.webp',
    detailImage: './images/portrait-blue.webp',
    colorways: [
      {
        id: 'indigo',
        name: { en: 'Indigo', zh: '靛蓝' },
        hex: '#24344A',
        palette: { bg: '#24344A', ink: '#D7D2C4', accent: '#9B4A44', soft: '#7D8E86' },
      },
      {
        id: 'brume',
        name: { en: 'Brume', zh: '薄雾' },
        hex: '#D9DDD4',
        palette: { bg: '#D9DDD4', ink: '#2A3A48', accent: '#8A4B44', soft: '#AEB8AE' },
      },
    ],
    story: {
      en: 'Drawn from a rainy afternoon in a temple garden: silver lines falling through cedar, a pale moon behind cloud, and the quiet red of a maple leaf. The pattern is deliberately imperfect, like rain on glass.',
      zh: '灵感来自寺院庭院里的一个雨天：银线穿过杉木落下，云后一枚淡月，还有枫叶安静的红。图案刻意保留不完美，如同落在玻璃上的雨。',
    },
    inspiration: { en: 'A temple garden, Kyoto — June', zh: '京都寺院庭院 — 六月' },
    notes: [
      { en: 'Silver rain', zh: '银色雨线' },
      { en: 'Cedar & moss', zh: '杉木与苔藓' },
      { en: 'One red maple leaf', zh: '一片红枫' },
    ],
  },
  {
    id: 'p-marrakech',
    slug: 'marrakech-hour',
    name: { en: 'Marrakech Hour', zh: '马拉喀什时刻' },
    subtitle: { en: 'Clay, saffron, shadow', zh: '陶土、藏红花与影' },
    priceUsd: 225,
    priceCny: 1640,
    collection: 'new',
    pattern: 'marrakech',
    image: './images/portrait-red.webp',
    detailImage: './images/portrait-red.webp',
    colorways: [
      {
        id: 'terre',
        name: { en: 'Terre cuite', zh: '陶土' },
        hex: '#B45F43',
        palette: { bg: '#B45F43', ink: '#F5E9D2', accent: '#D5A53B', soft: '#7C3B32' },
      },
      {
        id: 'nuit',
        name: { en: 'Nuit', zh: '夜色' },
        hex: '#412A2C',
        palette: { bg: '#412A2C', ink: '#E8CFA9', accent: '#D5A53B', soft: '#9B5F4C' },
      },
    ],
    story: {
      en: 'The hour when the souk turns gold and every doorway becomes a frame. Arches, zellige geometry, and the smell of saffron and dust, translated into a print that feels like a small journey.',
      zh: '当市集被染成金色，每一扇门都成了画框。拱门、zellige 几何纹样，以及藏红花与尘土的气息，被翻译成一幅像短途旅行般的图案。',
    },
    inspiration: { en: 'Medina of Marrakech — 18:15', zh: '马拉喀什老城 — 18:15' },
    notes: [
      { en: 'Terracotta & saffron', zh: '陶土与藏红花' },
      { en: 'Zellige arches', zh: 'Zellige 拱门' },
      { en: 'The last gold light', zh: '最后一缕金光' },
    ],
  },
  {
    id: 'p-cartographer',
    slug: 'the-cartographers-dream',
    name: { en: "The Cartographer's Dream", zh: '制图师的梦' },
    subtitle: { en: 'A map to elsewhere', zh: '去往远方的一张地图' },
    priceUsd: 265,
    priceCny: 1920,
    collection: 'limited',
    pattern: 'cartographer',
    image: './images/gift.webp',
    detailImage: './images/gift.webp',
    colorways: [
      {
        id: 'parchemin',
        name: { en: 'Parchemin', zh: '羊皮纸' },
        hex: '#E9E0CC',
        palette: { bg: '#E9E0CC', ink: '#2C3C3A', accent: '#A8493D', soft: '#B6A47F' },
      },
      {
        id: 'nuit',
        name: { en: 'Nuit', zh: '夜幕' },
        hex: '#263836',
        palette: { bg: '#263836', ink: '#E7DCC3', accent: '#C88B54', soft: '#8D9A86' },
      },
    ],
    story: {
      en: 'An imaginary map for a place that does not exist yet. Compass roses, contour lines, and a red route that keeps changing its mind. Numbered by hand in an edition of 150.',
      zh: '一张尚不存在之地的想象地图。罗盘、等高线，以及一条不断改变主意的红色路线。手工编号，限量 150 版。',
    },
    inspiration: { en: 'An atlas with no country', zh: '一本没有国界的地图册' },
    notes: [
      { en: 'Compass & contour', zh: '罗盘与等高线' },
      { en: 'Ink on parchment', zh: '羊皮纸上的墨' },
      { en: 'Edition of 150', zh: '限量 150 版' },
    ],
    edition: { en: 'Numbered edition of 150', zh: '手工编号，限量 150 版' },
  },
  {
    id: 'p-citrus',
    slug: 'salt-and-citrus',
    name: { en: 'Salt & Citrus', zh: '盐与柑橘' },
    subtitle: { en: 'A table by the sea', zh: '海边的一张桌子' },
    priceUsd: 215,
    priceCny: 1560,
    collection: 'bestseller',
    pattern: 'citrus',
    image: './images/lifestyle-geometric.webp',
    detailImage: './images/lifestyle-yellow.webp',
    colorways: [
      {
        id: 'citron',
        name: { en: 'Citron', zh: '柠檬' },
        hex: '#F1E8CF',
        palette: { bg: '#F1E8CF', ink: '#51603B', accent: '#D9A72D', soft: '#F4C95D' },
      },
      {
        id: 'mer',
        name: { en: 'Mer', zh: '海' },
        hex: '#DDE6E6',
        palette: { bg: '#DDE6E6', ink: '#3E5A53', accent: '#D1A22A', soft: '#A7C3BF' },
      },
    ],
    story: {
      en: 'Lemon trees in terracotta pots, a linen tablecloth, and the first cold glass of the afternoon. A bright, generous print designed to be worn with bare shoulders and salt in the air.',
      zh: '陶盆里的柠檬树、一块亚麻桌布，以及午后第一杯冰凉的饮品。明亮而慷慨的图案，适合露肩的夏天与带盐的风。',
    },
    inspiration: { en: 'A terrace in Menton — noon', zh: '芒通的一处露台 — 正午' },
    notes: [
      { en: 'Lemon & olive leaf', zh: '柠檬与橄榄叶' },
      { en: 'Blue stripe', zh: '蓝色条纹' },
      { en: 'Salt in the air', zh: '空气里的盐' },
    ],
  },
]

export const getProduct = (slug: string) => products.find((product) => product.slug === slug)
export const getProductById = (id: string) => products.find((product) => product.id === id)
export const featuredProducts = [products[0], products[1], products[2], products[5]]
export const collectionProducts = (collection: string) =>
  collection === 'all' ? products : products.filter((product) => product.collection === collection)
