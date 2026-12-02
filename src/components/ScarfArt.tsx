import { useId } from 'react'
import { cn } from '@/lib/utils'
import type { PatternName, ScarfPalette } from '@/types'

interface ScarfArtProps {
  pattern: PatternName
  palette: ScarfPalette
  className?: string
  label?: string
  showBrand?: boolean
}

function Garden({ p }: { p: ScarfPalette }) {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30)
  const vines = [
    'M170 250 C300 330 300 480 420 500 C520 515 545 430 620 405',
    'M830 250 C700 330 700 480 580 500 C480 515 455 430 380 405',
    'M170 750 C300 670 300 520 420 500 C520 485 545 570 620 595',
    'M830 750 C700 670 700 520 580 500 C480 485 455 570 380 595',
  ]
  return (
    <>
      <rect width="1000" height="1000" fill={p.bg} />
      <g opacity="0.16" stroke={p.ink} strokeWidth="2" fill="none">
        {[155, 190, 225, 260, 295, 330, 365].map((r) => <circle key={r} cx="500" cy="500" r={r} />)}
      </g>
      {vines.map((d, i) => (
        <g key={d} fill="none" stroke={p.ink} strokeWidth={i % 2 ? 4 : 6} opacity="0.9">
          <path d={d} />
          <path d={d} stroke={p.soft} strokeWidth="1.6" transform="translate(4 4)" opacity="0.7" />
        </g>
      ))}
      {[
        [260, 338, -35], [330, 470, 10], [392, 470, 65], [655, 373, -70], [700, 470, 15],
        [612, 470, 55], [258, 672, 35], [330, 535, -10], [390, 535, 70], [660, 663, -35],
        [700, 535, 10], [612, 535, 70],
      ].map(([x, y, r], i) => (
        <g key={`${x}-${y}-${i}`} transform={`translate(${x} ${y}) rotate(${r})`}>
          <path d="M0 0 C26 -46 62 -46 82 -18 C50 -6 24 14 0 0Z" fill={i % 3 === 0 ? p.accent : p.soft} opacity="0.9" />
          <path d="M8 -4 C30 -28 54 -32 70 -20" fill="none" stroke={p.bg} strokeWidth="2" opacity="0.45" />
        </g>
      ))}
      <g transform="translate(500 500)">
        <circle r="200" fill="none" stroke={p.ink} strokeWidth="3" opacity="0.65" />
        <circle r="181" fill="none" stroke={p.soft} strokeWidth="1.4" opacity="0.8" />
        {petals.map((angle, i) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <path
              d="M0 -38 C-42 -72 -44 -132 -8 -160 C0 -166 8 -166 16 -160 C44 -132 42 -72 0 -38Z"
              fill={i % 3 === 0 ? p.accent : i % 2 === 0 ? p.ink : p.soft}
              opacity={i % 3 === 0 ? 0.95 : 0.76}
            />
            <path d="M8 -62 C10 -104 15 -129 24 -143" fill="none" stroke={p.bg} strokeWidth="2.2" opacity="0.45" />
          </g>
        ))}
        <circle r="54" fill={p.accent} />
        <circle r="42" fill="none" stroke={p.ink} strokeWidth="2.5" opacity="0.8" />
        <circle r="17" fill={p.ink} />
        {Array.from({ length: 8 }, (_, i) => (
          <circle key={i} cx={Math.cos((i * Math.PI) / 4) * 94} cy={Math.sin((i * Math.PI) / 4) * 94} r="4.5" fill={p.ink} opacity="0.8" />
        ))}
      </g>
      <g fill={p.ink} opacity="0.55">
        {Array.from({ length: 18 }, (_, i) => (
          <circle key={i} cx={120 + (i % 2) * 760} cy={155 + Math.floor(i / 2) * 82} r={i % 3 === 0 ? 3 : 1.7} />
        ))}
      </g>
    </>
  )
}

function Riviera({ p }: { p: ScarfPalette }) {
  return (
    <>
      <rect width="1000" height="1000" fill={p.bg} />
      <g stroke={p.ink} opacity="0.13" strokeWidth="2">
        {Array.from({ length: 17 }, (_, i) => <path key={i} d={`M500 500 L${-200 + i * 90} -80`} />)}
      </g>
      <circle cx="500" cy="400" r="238" fill={p.accent} opacity="0.92" />
      <circle cx="500" cy="400" r="208" fill={p.bg} />
      <circle cx="500" cy="400" r="172" fill="none" stroke={p.ink} strokeWidth="5" />
      <g stroke={p.ink} strokeWidth="10" strokeLinecap="round">
        <path d="M330 640 C410 590 480 590 560 640 C640 690 710 690 790 640" fill="none" />
        <path d="M290 700 C380 648 460 648 550 700 C640 752 730 752 820 700" fill="none" opacity="0.8" />
        <path d="M250 760 C350 706 440 706 530 760 C620 814 720 814 810 760" fill="none" opacity="0.6" />
      </g>
      <g fill="none" stroke={p.soft} strokeWidth="4">
        <path d="M265 620 C350 568 435 568 520 620 C605 672 690 672 775 620" />
        <path d="M225 680 C320 624 420 624 515 680 C610 736 710 736 805 680" opacity="0.7" />
      </g>
      <g transform="translate(500 292)">
        <path d="M-48 52 L0 -122 L52 52Z" fill={p.ink} />
        <path d="M-20 52 L0 -55 L26 52Z" fill={p.bg} />
        <path d="M0 -122 L-22 136 L0 104 L22 136Z" fill={p.ink} opacity="0.7" />
        <path d="M-48 52 L-102 70 L-52 82 M52 52 L104 70 L52 82" fill="none" stroke={p.ink} strokeWidth="5" />
      </g>
      <g transform="translate(500 500)">
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 30})`}>
            <path d="M0 -218 L8 -190 L0 -166 L-8 -190Z" fill={i % 2 ? p.accent : p.ink} />
          </g>
        ))}
      </g>
      <g opacity="0.95" fill={p.ink}>
        <circle cx="178" cy="182" r="8" />
        <circle cx="822" cy="182" r="8" />
        <circle cx="178" cy="818" r="8" />
        <circle cx="822" cy="818" r="8" />
      </g>
      <g stroke={p.ink} strokeWidth="3" opacity="0.8" fill="none">
        <path d="M110 500 C170 455 230 455 290 500 C230 545 170 545 110 500Z" />
        <path d="M710 500 C770 455 830 455 890 500 C830 545 770 545 710 500Z" />
      </g>
    </>
  )
}

function Kyoto({ p, uid }: { p: ScarfPalette; uid: string }) {
  const maple = (x: number, y: number, scale: number, rotate: number, color: string) => (
    <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M0 0 L-7 -38 L-31 -53 L-17 -82 L0 -66 L17 -82 L31 -53 L7 -38Z" fill={color} />
      <path d="M0 -6 L0 34" stroke={color} strokeWidth="3.5" />
    </g>
  )
  return (
    <>
      <rect width="1000" height="1000" fill={p.bg} />
      <defs>
        <pattern id={`${uid}-rain`} width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
          <line x1="0" y1="0" x2="0" y2="34" stroke={p.ink} strokeWidth="1.1" opacity="0.22" />
        </pattern>
        <pattern id={`${uid}-waves`} width="70" height="35" patternUnits="userSpaceOnUse">
          <path d="M0 35 A35 35 0 0 1 70 35" fill="none" stroke={p.soft} strokeWidth="1.2" opacity="0.5" />
          <path d="M-35 35 A35 35 0 0 1 35 35 M35 35 A35 35 0 0 1 105 35" fill="none" stroke={p.ink} strokeWidth="1" opacity="0.3" />
        </pattern>
      </defs>
      <rect width="1000" height="1000" fill={`url(#${uid}-rain)`} />
      <circle cx="744" cy="258" r="172" fill={p.ink} opacity="0.9" />
      <circle cx="785" cy="225" r="172" fill={p.bg} />
      <g opacity="0.7" fill="none" stroke={p.ink} strokeWidth="2">
        <path d="M0 566 C120 486 220 486 330 566 C440 646 540 646 660 566 C770 492 880 492 1000 566" />
        <path d="M0 606 C120 526 220 526 330 606 C440 686 540 686 660 606 C770 532 880 532 1000 606" opacity="0.6" />
      </g>
      <g>
        <path d="M66 742 L230 496 L360 642 L500 438 L650 654 L770 522 L934 742Z" fill={p.soft} opacity="0.42" />
        <path d="M66 784 L230 558 L360 690 L500 500 L650 700 L770 584 L934 784Z" fill={p.bg} opacity="0.9" />
        <path d="M66 784 L230 558 L360 690 L500 500 L650 700 L770 584 L934 784Z" fill="none" stroke={p.ink} strokeWidth="3" opacity="0.7" />
      </g>
      <g opacity="0.34">
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M0 ${812 + i * 28} C150 ${782 + i * 28} 270 ${842 + i * 28} 420 ${812 + i * 28} C570 ${782 + i * 28} 700 ${842 + i * 28} 1000 ${812 + i * 28}`} fill="none" stroke={i % 2 ? p.soft : p.ink} strokeWidth="2" />
        ))}
      </g>
      {maple(220, 330, 1.55, -24, p.accent)}
      {maple(294, 388, 0.95, 38, p.accent)}
      {maple(760, 742, 1.1, 18, p.accent)}
      <g fill="none" stroke={p.ink} strokeWidth="2" opacity="0.5">
        <path d="M140 200 C260 170 330 242 420 206" />
        <path d="M120 242 C250 212 340 278 438 238" />
      </g>
      <g opacity="0.75">
        {Array.from({ length: 8 }, (_, i) => (
          <circle key={i} cx={112 + i * 36} cy={158 + (i % 3) * 18} r="2.2" fill={p.ink} />
        ))}
      </g>
      <rect x="46" y="870" width="908" height="84" fill={`url(#${uid}-waves)`} opacity="0.75" />
    </>
  )
}

function Marrakech({ p, uid }: { p: ScarfPalette; uid: string }) {
  return (
    <>
      <rect width="1000" height="1000" fill={p.bg} />
      <defs>
        <pattern id={`${uid}-zellige`} width="100" height="100" patternUnits="userSpaceOnUse">
          <g fill="none" stroke={p.ink} strokeWidth="1.6" opacity="0.3">
            <path d="M50 8 L62 38 L92 50 L62 62 L50 92 L38 62 L8 50 L38 38Z" />
            <circle cx="50" cy="50" r="8" />
            <path d="M0 0 L18 18 M100 0 L82 18 M0 100 L18 82 M100 100 L82 82" />
          </g>
        </pattern>
        <clipPath id={`${uid}-arch`}>
          <path d="M292 806 L292 480 C292 314 382 226 500 226 C618 226 708 314 708 480 L708 806Z" />
        </clipPath>
      </defs>
      <rect width="1000" height="1000" fill={`url(#${uid}-zellige)`} />
      <g opacity="0.12" stroke={p.ink} strokeWidth="1.3" fill="none">
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${80 + i * 94} 80 L${80 + i * 94} 920`} />)}
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M80 ${80 + i * 94} L920 ${80 + i * 94}`} />)}
      </g>
      <path d="M292 806 L292 480 C292 314 382 226 500 226 C618 226 708 314 708 480 L708 806Z" fill={p.soft} opacity="0.3" />
      <g clipPath={`url(#${uid}-arch)`}>
        <rect x="292" y="226" width="416" height="580" fill={`url(#${uid}-zellige)`} opacity="0.8" />
        <circle cx="500" cy="548" r="118" fill={p.accent} opacity="0.9" />
        <circle cx="500" cy="548" r="96" fill="none" stroke={p.ink} strokeWidth="4" />
        {Array.from({ length: 16 }, (_, i) => (
          <g key={i} transform={`translate(500 548) rotate(${i * 22.5})`}>
            <path d="M0 -124 L10 -147 L0 -170 L-10 -147Z" fill={i % 2 ? p.ink : p.accent} opacity="0.85" />
          </g>
        ))}
        <path d="M292 742 C372 690 430 690 500 742 C570 794 630 794 708 742" fill="none" stroke={p.ink} strokeWidth="3" opacity="0.6" />
      </g>
      <path d="M292 806 L292 480 C292 314 382 226 500 226 C618 226 708 314 708 480 L708 806Z" fill="none" stroke={p.ink} strokeWidth="8" />
      <path d="M315 806 L315 483 C315 327 397 252 500 252 C603 252 685 327 685 483 L685 806Z" fill="none" stroke={p.accent} strokeWidth="3" />
      <g fill={p.accent}>
        {[160, 840].map((x) => (
          <g key={x}>
            <circle cx={x} cy="226" r="14" />
            <circle cx={x} cy="806" r="14" />
          </g>
        ))}
      </g>
      <g fill="none" stroke={p.ink} strokeWidth="2.4" opacity="0.7">
        {Array.from({ length: 8 }, (_, i) => (
          <path key={i} d={`M${88 + i * 104} 104 L${104 + i * 104} 120 L${88 + i * 104} 136 L${72 + i * 104} 120Z`} />
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <path key={`b${i}`} d={`M${88 + i * 104} 864 L${104 + i * 104} 880 L${88 + i * 104} 896 L${72 + i * 104} 880Z`} />
        ))}
      </g>
      <g opacity="0.7" fill={p.ink}>
        {Array.from({ length: 14 }, (_, i) => (
          <circle key={i} cx={150 + i * 54} cy={i % 2 ? 176 : 844} r="3" />
        ))}
      </g>
    </>
  )
}

function Cartographer({ p, uid }: { p: ScarfPalette; uid: string }) {
  return (
    <>
      <rect width="1000" height="1000" fill={p.bg} />
      <defs>
        <pattern id={`${uid}-grid`} width="50" height="50" patternUnits="userSpaceOnUse">
          <path d="M50 0 L0 0 0 50" fill="none" stroke={p.soft} strokeWidth="1" opacity="0.28" />
        </pattern>
      </defs>
      <rect width="1000" height="1000" fill={`url(#${uid}-grid)`} />
      <g fill="none" stroke={p.ink} strokeWidth="1.3" opacity="0.4">
        <path d="M70 760 C190 680 270 716 350 646 C440 566 560 628 650 544 C735 466 820 486 930 396" />
        <path d="M70 800 C190 720 280 762 360 688 C450 610 560 668 660 588 C746 520 838 544 930 452" opacity="0.7" />
        <path d="M70 840 C200 766 290 806 380 736 C472 662 582 712 674 636 C764 562 850 588 930 510" opacity="0.45" />
        <path d="M92 320 C170 262 248 292 312 230 C390 156 474 210 548 146" opacity="0.55" />
        <path d="M120 366 C205 306 280 332 346 274 C420 210 500 250 576 190" opacity="0.35" />
      </g>
      <g transform="translate(500 500)">
        <circle r="218" fill="none" stroke={p.ink} strokeWidth="4" />
        <circle r="192" fill="none" stroke={p.accent} strokeWidth="1.4" />
        <circle r="74" fill="none" stroke={p.ink} strokeWidth="3" />
        <circle r="48" fill="none" stroke={p.ink} strokeWidth="1.5" />
        {Array.from({ length: 32 }, (_, i) => (
          <line key={i} x1="0" y1="-204" x2="0" y2={i % 8 === 0 ? -226 : -216} stroke={p.ink} strokeWidth={i % 8 === 0 ? 3 : 1.4} transform={`rotate(${i * 11.25})`} />
        ))}
        {Array.from({ length: 4 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 90})`}>
            <path d="M0 -190 L38 -38 L0 -4 L-38 -38Z" fill={i % 2 ? p.bg : p.ink} stroke={p.ink} strokeWidth="2" />
            <path d="M0 -190 L0 -4" stroke={i % 2 ? p.ink : p.bg} strokeWidth="2" />
          </g>
        ))}
        {Array.from({ length: 4 }, (_, i) => (
          <g key={`d${i}`} transform={`rotate(${45 + i * 90})`}>
            <path d="M0 -142 L14 -14 L0 0 L-14 -14Z" fill={p.soft} opacity="0.8" />
          </g>
        ))}
        <circle r="15" fill={p.accent} />
        <text x="0" y="-246" textAnchor="middle" fill={p.ink} fontFamily="Cormorant Garamond, serif" fontSize="34" letterSpacing="4">N</text>
      </g>
      <path d="M124 790 C220 730 244 620 352 574 C438 538 416 420 508 386 C600 352 648 270 780 250" fill="none" stroke={p.accent} strokeWidth="4" strokeDasharray="3 13" strokeLinecap="round" />
      <g fill={p.accent} stroke={p.bg} strokeWidth="3">
        <circle cx="124" cy="790" r="10" />
        <circle cx="352" cy="574" r="8" />
        <circle cx="508" cy="386" r="8" />
        <circle cx="780" cy="250" r="10" />
      </g>
      <g fill="none" stroke={p.ink} strokeWidth="2" opacity="0.7">
        <path d="M144 658 C182 620 236 620 274 658 C236 696 182 696 144 658Z" />
        <path d="M726 706 C756 672 804 672 834 706 C804 740 756 740 726 706Z" />
        <path d="M150 252 C190 216 234 220 262 252" />
      </g>
      <g fill={p.ink} fontFamily="Cormorant Garamond, serif" fontSize="21" letterSpacing="5" opacity="0.6">
        <text x="152" y="230">MARE INCOGNITUM</text>
        <text x="622" y="852">VIA VERMILION</text>
      </g>
      <g stroke={p.ink} strokeWidth="2" opacity="0.5">
        {Array.from({ length: 9 }, (_, i) => <line key={`x${i}`} x1={78 + i * 105} y1="66" x2={78 + i * 105} y2="82" />)}
        {Array.from({ length: 9 }, (_, i) => <line key={`y${i}`} x1="66" y1={78 + i * 105} x2="82" y2={78 + i * 105} />)}
      </g>
    </>
  )
}

function Citrus({ p, uid }: { p: ScarfPalette; uid: string }) {
  return (
    <>
      <rect width="1000" height="1000" fill={p.bg} />
      <defs>
        <pattern id={`${uid}-stripes`} width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="11" height="22" fill={p.ink} opacity="0.14" />
        </pattern>
      </defs>
      <rect x="58" y="58" width="884" height="884" fill={`url(#${uid}-stripes)`} opacity="0.55" />
      <rect x="95" y="95" width="810" height="810" fill={p.bg} />
      <g fill="none" stroke={p.ink} strokeWidth="7">
        <path d="M128 346 C236 302 326 336 404 292 C506 234 584 214 692 246 C766 268 828 252 872 224" />
        <path d="M150 700 C260 746 336 706 424 738 C536 778 632 808 742 770 C810 746 850 756 878 782" />
      </g>
      <g fill="none" stroke={p.ink} strokeWidth="3" opacity="0.75">
        <path d="M128 346 C236 302 326 336 404 292 C506 234 584 214 692 246 C766 268 828 252 872 224" strokeDasharray="14 9" />
      </g>
      {[
        [208, 326, 42, -28], [310, 340, 34, 18], [478, 274, 46, -38], [602, 250, 38, 20], [744, 264, 32, -16],
        [242, 714, 36, 28], [370, 724, 42, -22], [508, 758, 34, 16], [668, 786, 40, -24], [788, 760, 32, 20],
      ].map(([x, y, s, r], i) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
          <ellipse rx={s} ry={s * 0.38} fill={i % 3 === 0 ? p.ink : p.ink} opacity="0.9" transform="rotate(-30)" />
          <path d={`M${-s} 0 C${-s / 2} ${-s * 0.5} ${s / 2} ${-s * 0.5} ${s} 0`} fill="none" stroke={p.bg} strokeWidth="1.6" opacity="0.55" />
        </g>
      ))}
      <g transform="translate(500 500)">
        <circle r="218" fill={p.soft} opacity="0.3" />
        <circle r="218" fill="none" stroke={p.ink} strokeWidth="3" opacity="0.6" />
        <g transform="rotate(-18)">
          <ellipse cx="-20" cy="0" rx="150" ry="92" fill={p.accent} />
          <ellipse cx="132" cy="-42" rx="94" ry="58" fill={p.accent} opacity="0.92" />
          <ellipse cx="-20" cy="0" rx="150" ry="92" fill="none" stroke={p.ink} strokeWidth="2" opacity="0.55" />
          <path d="M-20 -92 C-6 -36 -6 36 -20 92 M52 -78 C62 -26 62 28 52 78 M-96 -50 C-72 -20 -72 22 -96 52" fill="none" stroke={p.bg} strokeWidth="2" opacity="0.55" />
          <path d="M-154 0 C-206 -20 -220 -64 -202 -96 C-168 -84 -148 -46 -154 0Z" fill={p.ink} />
          <path d="M-154 10 C-214 26 -242 6 -248 -26 C-210 -28 -176 -8 -154 10Z" fill={p.ink} opacity="0.92" />
          <path d="M128 -100 C146 -146 192 -162 224 -146 C208 -108 170 -90 128 -100Z" fill={p.ink} opacity="0.88" />
          <path d="M178 28 C220 52 232 94 212 122 C182 106 166 68 178 28Z" fill={p.ink} opacity="0.8" />
          <circle cx="132" cy="-42" r="10" fill={p.bg} opacity="0.7" />
        </g>
        <g fill="none" stroke={p.ink} strokeWidth="2" opacity="0.65">
          <circle r="242" strokeDasharray="2 12" />
        </g>
      </g>
      <g fill={p.ink} opacity="0.8">
        {[
          [160, 160], [840, 160], [160, 840], [840, 840], [500, 150], [500, 850], [150, 500], [850, 500],
        ].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="5" />)}
      </g>
    </>
  )
}

export function ScarfArt({ pattern, palette, className, label, showBrand = true }: ScarfArtProps) {
  const rawId = useId()
  const uid = `scarf-${rawId.replace(/:/g, '')}`
  const content = {
    garden: <Garden p={palette} />,
    riviera: <Riviera p={palette} />,
    kyoto: <Kyoto p={palette} uid={uid} />,
    marrakech: <Marrakech p={palette} uid={uid} />,
    cartographer: <Cartographer p={palette} uid={uid} />,
    citrus: <Citrus p={palette} uid={uid} />,
  }[pattern]

  return (
    <div className={cn('scarf-art relative overflow-hidden', className)}>
      <svg
        viewBox="0 0 1000 1000"
        className="block h-full w-full"
        role={label ? 'img' : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
      >
        <defs>
          <radialGradient id={`${uid}-light`} cx="30%" cy="20%" r="80%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.18" />
            <stop offset="55%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.13" />
          </radialGradient>
        </defs>
        <rect width="1000" height="1000" fill={palette.bg} />
        <g>{content}</g>
        <rect x="30" y="30" width="940" height="940" fill="none" stroke={palette.ink} strokeWidth="2.5" opacity="0.72" />
        <rect x="44" y="44" width="912" height="912" fill="none" stroke={palette.accent} strokeWidth="1" opacity="0.65" />
        {showBrand && (
          <g fill={palette.ink} opacity="0.78" fontFamily="Cormorant Garamond, Georgia, serif" textAnchor="middle">
            <text x="500" y="962" fontSize="21" letterSpacing="8">MAISON ÉLAN</text>
            <text x="500" y="82" fontSize="15" letterSpacing="6" opacity="0.8">PARIS · COMO</text>
          </g>
        )}
        <rect width="1000" height="1000" fill={`url(#${uid}-light)`} />
      </svg>
      <div className="scarf-sheen pointer-events-none absolute inset-0" />
    </div>
  )
}
