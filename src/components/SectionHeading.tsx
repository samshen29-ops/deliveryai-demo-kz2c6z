import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('eyebrow', className)}>{children}</p>
}

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  intro?: string
  align?: 'left' | 'center'
  className?: string
  titleClassName?: string
}

export function SectionHeading({ eyebrow, title, intro, align = 'left', className, titleClassName }: SectionHeadingProps) {
  return (
    <div className={cn(align === 'center' && 'mx-auto max-w-3xl text-center', className)}>
      {eyebrow && <Eyebrow className={align === 'center' ? 'justify-center' : undefined}>{eyebrow}</Eyebrow>}
      <h2 className={cn('mt-5 font-display text-4xl leading-[1.04] tracking-[-0.02em] text-ink sm:text-5xl lg:text-[3.6rem]', titleClassName)}>{title}</h2>
      {intro && <p className={cn('mt-6 max-w-2xl text-[15px] leading-7 text-ink/60', align === 'center' && 'mx-auto')}>{intro}</p>}
    </div>
  )
}
