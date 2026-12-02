import { useId, useState, type FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { useLocale } from '@/hooks/useLocale'
import { cn, safeRead, safeWrite } from '@/lib/utils'

export function Newsletter({ compact = false, dark = false, className }: { compact?: boolean; dark?: boolean; className?: string }) {
  const { t } = useLocale()
  const inputId = useId()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'success' | 'invalid' | 'already'>('idle')

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const value = email.trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setStatus('invalid')
      return
    }
    const list = safeRead<string[]>('maison-elan-newsletter', [])
    if (list.includes(value)) {
      setStatus('already')
      return
    }
    safeWrite('maison-elan-newsletter', [...list, value])
    setStatus('success')
    setEmail('')
  }

  return (
    <div className={className}>
      {!compact && (
        <>
          <p className={cn('eyebrow', dark && '!text-parchment/55 before:!bg-parchment/45')}>{t('home.newsletter_eyebrow')}</p>
          <h2 className={cn('mt-5 font-display text-4xl leading-tight text-ink sm:text-5xl', dark && 'text-parchment')}>{t('home.newsletter_title')}</h2>
          <p className={cn('mt-4 max-w-xl text-sm leading-7 text-ink/60', dark && 'text-parchment/60')}>{t('home.newsletter_text')}</p>
        </>
      )}
      <form onSubmit={submit} noValidate className={cn('mt-7', compact && 'mt-0')}>
        <div className={cn('flex items-center border-b', dark ? 'border-parchment/30' : 'border-ink/30')}>
          <label htmlFor={inputId} className="sr-only">
            {t('footer.email_placeholder')}
          </label>
          <input
            id={inputId}
            type="email"
            value={email}
            onChange={(event) => { setEmail(event.target.value); setStatus('idle') }}
            placeholder={compact ? t('footer.email_placeholder') : t('home.newsletter_placeholder')}
            aria-invalid={status === 'invalid'}
            className={cn('h-12 w-full bg-transparent text-sm outline-none placeholder:text-ink/50', dark ? 'text-parchment placeholder:text-parchment/35' : 'text-ink')}
          />
          <button
            type="submit"
            className={cn('flex h-12 shrink-0 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] transition hover:opacity-60', dark ? 'text-parchment' : 'text-ink')}
          >
            {t('footer.subscribe')} <ArrowRight size={14} />
          </button>
        </div>
        <div className="min-h-6 pt-2" aria-live="polite">
          {status === 'success' && <p className={cn('text-[11px]', dark ? 'text-parchment/70' : 'text-olive')}>{t('newsletter.success')}</p>}
          {status === 'invalid' && <p className="text-[11px] text-wine">{t('newsletter.invalid')}</p>}
          {status === 'already' && <p className={cn('text-[11px]', dark ? 'text-parchment/70' : 'text-ink/55')}>{t('newsletter.already')}</p>}
          {!compact && status === 'idle' && <p className={cn('text-[10px] leading-4 text-ink/50', dark && 'text-parchment/35')}>{t('home.newsletter_legal')}</p>}
        </div>
      </form>
    </div>
  )
}
