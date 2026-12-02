import * as Dialog from '@radix-ui/react-dialog'
import { useTranslation } from 'react-i18next'
import { X } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  children: ReactNode
  side?: 'right' | 'left' | 'top'
  className?: string
  hideHeader?: boolean
}

export function Sheet({ open, onOpenChange, title, children, side = 'right', className, hideHeader = false }: SheetProps) {
  const { t } = useTranslation()
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-ink/45 backdrop-blur-[2px] data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in" />
        <Dialog.Content
          className={cn(
            'fixed z-[90] flex flex-col bg-parchment text-ink shadow-2xl outline-none',
            side === 'right' && 'inset-y-0 right-0 w-full max-w-[440px] data-[state=closed]:animate-drawer-out data-[state=open]:animate-drawer-in',
            side === 'left' && 'inset-y-0 left-0 w-full max-w-[440px] data-[state=closed]:animate-drawer-left-out data-[state=open]:animate-drawer-left-in',
            side === 'top' && 'inset-x-0 top-0 max-h-[90svh] w-full data-[state=closed]:animate-search-out data-[state=open]:animate-search-in',
            className,
          )}
          aria-describedby={undefined}
        >
          {hideHeader ? (
            <Dialog.Title className="sr-only">{title}</Dialog.Title>
          ) : (
            <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4 sm:px-7">
              <Dialog.Title className="font-display text-2xl">{title}</Dialog.Title>
              <Dialog.Close className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wine" aria-label={t('common.close')}>
                <X size={20} strokeWidth={1.4} />
              </Dialog.Close>
            </div>
          )}
          <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
