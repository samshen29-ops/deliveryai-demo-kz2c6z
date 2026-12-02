import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string
  children: ReactNode
}

export function Link({ to, children, className, onClick, ...props }: LinkProps) {
  return (
    <a
      href={`#${to}`}
      className={cn('transition-colors', className)}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
      }}
      {...props}
    >
      {children}
    </a>
  )
}
