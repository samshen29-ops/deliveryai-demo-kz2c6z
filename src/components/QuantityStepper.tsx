import { Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

interface QuantityStepperProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  label: string
  className?: string
}

export function QuantityStepper({ value, onChange, min = 1, max = 10, label, className }: QuantityStepperProps) {
  return (
    <div className={cn('inline-flex h-9 items-center rounded-full border border-ink/20', className)} role="group" aria-label={label}>
      <button
        type="button"
        className="flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-ink/5 disabled:opacity-30"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={`${label} −`}
      >
        <Minus size={13} />
      </button>
      <span className="min-w-7 text-center text-[12px] tabular-nums" aria-live="polite">{value}</span>
      <button
        type="button"
        className="flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-ink/5 disabled:opacity-30"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={`${label} +`}
      >
        <Plus size={13} />
      </button>
    </div>
  )
}
