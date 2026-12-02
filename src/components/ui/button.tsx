import * as React from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'outline' | 'ghost' | 'light' | 'underline'
type Size = 'default' | 'sm' | 'lg' | 'icon'

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-parchment hover:bg-wine border border-ink hover:border-wine',
  outline: 'border border-ink/35 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-parchment',
  ghost: 'bg-transparent text-ink hover:bg-ink/5',
  light: 'bg-parchment text-ink hover:bg-white border border-transparent',
  underline: 'bg-transparent text-ink underline-offset-4 hover:underline !px-0',
}

const sizes: Record<Size, string> = {
  default: 'h-12 px-7 text-[11px]',
  sm: 'h-9 px-4 text-[10px]',
  lg: 'h-14 px-9 text-[11px]',
  icon: 'h-11 w-11 p-0',
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'default', type = 'button', ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2.5 rounded-full font-sans font-semibold uppercase tracking-[0.18em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wine focus-visible:ring-offset-2 focus-visible:ring-offset-parchment disabled:pointer-events-none disabled:opacity-45',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  ),
)
Button.displayName = 'Button'
