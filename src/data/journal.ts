import type { JournalArticle } from '@/types'

export const journalArticles: JournalArticle[] = [
  {
    slug: 'the-alchemy-of-color',
    category: { en: 'Craft', zh: '手艺' },
    title: { en: 'The alchemy of color', zh: '色彩的炼金术' },
    excerpt: {
      en: 'Inside the Como studio where sixteen screens, a steady hand, and the memory of a garden become a single square of silk.',
      zh: '走进科莫工坊：十六块网版、一双稳的手，以及一座花园的记忆，如何成为一方丝巾。',
    },
    readTime: { en: '5 min read', zh: '阅读约 5 分钟' },
    date: { en: '14 September 2026', zh: '2026 年 9 月 14 日' },
    image: './images/editorial-scarf.webp',
    paragraphs: [
      {
        en: 'The first thing you notice in the studio is not the color. It is the quiet. Bolts of silk stand against the wall like patient guests, and the only sound is the soft drag of a squeegee across a screen.',
        zh: '走进工坊，最先注意到的并不是颜色，而是安静。成卷的丝绸靠墙而立，像耐心等候的客人；唯一的声音，是刮刀缓缓掠过网版。',
      },
      {
        en: 'Our printer, Luca, has worked with silk for thirty-one years. He mixes pigment by eye, adding a drop of ochre, then a breath of green, until the color matches a painted swatch that has traveled from Paris in a paper envelope. “The eye remembers,” he says. “The machine does not.”',
        zh: '我们的印师 Luca 与丝绸相处了三十一年。他凭眼睛调色，加一滴赭石，再添一点绿，直到颜色与从巴黎纸信封里寄来的手绘色卡相遇。“眼睛会记得，”他说，“机器不会。”',
      },
      {
        en: 'A single scarf can require sixteen screens, each one a separate layer of color. They are printed in sequence, dried between passes, and checked against the original painting under a north-facing window. The process cannot be hurried. Silk has a memory of its own.',
        zh: '一方丝巾最多需要十六块网版，每块都是一层独立的颜色。它们依次印制，在每次套色之间晾干，再在北向窗前与原始画稿比对。这个过程急不得。丝绸有自己的记忆。',
      },
      {
        en: 'What emerges is never an exact replica. There are tiny shifts at the edges, a variation in saturation where the screen met the fabric. We keep them. They are the evidence of a human hand, and the reason no two Élan squares are quite alike.',
        zh: '最终呈现的从来不是精确复制品。边缘有细微位移，网版与织物相接之处的饱和度也略有不同。我们保留这些痕迹。它们是双手的证明，也是每一条 Élan 丝巾都不尽相同的原因。',
      },
    ],
    quote: {
      en: 'The eye remembers. The machine does not.',
      zh: '眼睛会记得。机器不会。',
    },
    quoteBy: { en: 'Luca, master printer, Como', zh: 'Luca，科莫印师' },
  },
  {
    slug: 'how-to-tie-a-silk-story',
    category: { en: 'Style', zh: '风格' },
    title: { en: 'How to tie a silk story', zh: '如何系起一个丝绸故事' },
    excerpt: {
      en: 'Four gestures, one square. A quiet guide to wearing silk without overthinking it.',
      zh: '四个动作，一方丝巾。关于如何不费力地佩戴丝绸的一点指引。',
    },
    readTime: { en: '4 min read', zh: '阅读约 4 分钟' },
    date: { en: '2 October 2026', zh: '2026 年 10 月 2 日' },
    image: './images/knot.webp',
    paragraphs: [
      {
        en: 'The best way to wear a silk square is the way you will forget you are wearing it. Start with a simple triangle, folded on the diagonal, then rolled from the point toward the long edge until it is narrow enough to sit comfortably at the neck.',
        zh: '佩戴丝巾最好的方式，是让您忘了自己正戴着它。从简单的三角形开始：沿对角线折起，再从尖角向长边卷起，直到宽度刚好舒服地落在颈间。',
      },
      {
        en: 'For a neckerchief, bring the ends around once and tie a loose knot at the side. Let one end fall longer than the other. The asymmetry is what makes it feel personal rather than borrowed.',
        zh: '做颈间方巾时，将两端绕一圈，在侧面松松打一个结。让一端比另一端垂得更长。不对称，才会像自己的东西，而不是借来的。',
      },
      {
        en: 'For a head wrap, fold the scarf into a wide band and place it at the hairline. Tie at the back, tuck the ends, and pull a few strands loose at the temples. It should look like the wind did half the work.',
        zh: '做包头式时，将丝巾折成较宽的带状，置于发际线。在脑后系好，收好尾端，再在鬓角留出几缕发丝。看起来应当像风替您完成了一半。',
      },
      {
        en: 'And when in doubt, tie it to a bag. Thread the scarf through a handle, knot once, and let the print move as you walk. A silk square is not a rule. It is a small, bright thing to carry.',
        zh: '拿不定主意时，就把它系在包上。将丝巾穿过提手，打一个结，让图案随步伐流动。丝巾不是规则，而是一件可以随身携带的、明亮的小东西。',
      },
    ],
    quote: {
      en: 'A silk square is not a rule. It is a small, bright thing to carry.',
      zh: '丝巾不是规则，而是一件可以随身携带的、明亮的小东西。',
    },
    quoteBy: { en: 'Studio note, Paris', zh: '巴黎工作室笔记' },
  },
  {
    slug: 'a-garden-after-dark',
    category: { en: 'Design', zh: '设计' },
    title: { en: 'A garden after dark', zh: '入夜之后的花园' },
    excerpt: {
      en: 'The night walk that became our first print, and why some places stay with us long after we leave them.',
      zh: '一次夜行如何成为我们的第一幅图案，以及为什么有些地方会在离开很久之后仍留在我们身上。',
    },
    readTime: { en: '6 min read', zh: '阅读约 6 分钟' },
    date: { en: '21 October 2026', zh: '2026 年 10 月 21 日' },
    image: './images/portrait-blue.webp',
    paragraphs: [
      {
        en: 'It was late September, and the Jardin des Plantes was closing. We slipped through the gate just before the guard turned the lock, promising ourselves ten minutes. We stayed for an hour.',
        zh: '那是九月末，巴黎植物园即将闭园。我们在管理员落锁前溜进门，答应自己只待十分钟。最后待了一个小时。',
      },
      {
        en: 'In the dark, the garden became another country. The peonies were closed, but their scent was louder. A cat crossed the path without looking at us. Somewhere, water moved through a stone channel, though we never found it.',
        zh: '在黑暗中，花园变成了另一个国家。牡丹合上了，香气却更响。一只猫从路上走过，没有看我们。某处有水流过石渠，但我们始终没有找到它。',
      },
      {
        en: 'Back home, I painted what I could remember: the gate, the shape of the leaves, the particular green that only exists after rain at night. I did not paint the path or the cat. Some things are meant to stay in the memory rather than the picture.',
        zh: '回到家，我画下还能记得的部分：门、叶子的形状，以及那种只存在于雨后夜里的绿。我没有画小径，也没有画那只猫。有些东西应该留在记忆里，而不是画中。',
      },
      {
        en: 'Le Jardin de Minuit is that walk, folded into silk. It is not a literal map of the garden. It is the feeling of being somewhere you are not supposed to be, with someone you are glad to be there with.',
        zh: '《午夜花园》就是那次散步，被折进丝绸里。它不是花园的写实地图，而是那种感觉——身处一个本不该停留的地方，身边有一个让您庆幸同行的人。',
      },
    ],
    quote: {
      en: 'Some places stay with us because we left a version of ourselves there.',
      zh: '有些地方之所以留下，是因为我们把某一个自己留在了那里。',
    },
    quoteBy: { en: 'Camille Laurent, Founder', zh: 'Camille Laurent，创始人' },
  },
  {
    slug: 'the-slow-art-of-the-hand-rolled-edge',
    category: { en: 'Craft', zh: '手艺' },
    title: { en: 'The slow art of the hand-rolled edge', zh: '手工卷边的慢手艺' },
    excerpt: {
      en: 'Two hours, one pair of hands, and a hem that gives a silk square its particular weight and fall.',
      zh: '两个小时、一双手，以及一条让丝巾拥有独特垂坠感的手工卷边。',
    },
    readTime: { en: '3 min read', zh: '阅读约 3 分钟' },
    date: { en: '8 November 2026', zh: '2026 年 11 月 8 日' },
    image: './images/atelier.webp',
    paragraphs: [
      {
        en: 'A machine can finish a hem in seconds. Ours takes closer to two hours. The edge of the silk is rolled between the fingers, folded over itself, and stitched with a needle so fine it leaves almost no trace.',
        zh: '机器可以在几秒钟内完成一条边。我们的卷边需要接近两个小时。丝巾的边缘在指间被卷起、折叠，再以极细的针脚缝合，几乎不留下痕迹。',
      },
      {
        en: 'This matters more than it sounds. A hand-rolled edge gives the square a subtle weight, helping it fall rather than float. It also makes the corners softer, so the scarf can be tied close to the skin without stiffness.',
        zh: '这件事比听起来更重要。手工卷边赋予方巾细微的重量，让它垂落而不是飘浮。它也让四角更柔软，使丝巾可以贴肤系结而不显僵硬。',
      },
      {
        en: 'Our finisher, Marta, has been rolling hems for twenty-two years. She works without a magnifying glass, her thumb and forefinger moving in a rhythm too quick to follow. “You cannot teach the rhythm,” she says. “You can only learn it.”',
        zh: '我们的收尾师 Marta 已经做了二十二年卷边。她不用放大镜，拇指与食指的动作快得难以跟随。“节奏是教不会的，”她说，“只能自己学会。”',
      },
      {
        en: 'It is a small, almost invisible detail. But it is the difference between a piece of printed fabric and a scarf you will keep for thirty years. We choose the latter, every time.',
        zh: '这是一个微小到几乎看不见的细节，却区分了一块印花布料与一条会陪伴您三十年的丝巾。每一次，我们都选择后者。',
      },
    ],
    quote: {
      en: 'You cannot teach the rhythm. You can only learn it.',
      zh: '节奏是教不会的，只能自己学会。',
    },
    quoteBy: { en: 'Marta, finisher, Como', zh: 'Marta，科莫收尾师' },
  },
]

export const getArticle = (slug: string) => journalArticles.find((article) => article.slug === slug)
