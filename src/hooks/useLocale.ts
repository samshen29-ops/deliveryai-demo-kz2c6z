import { useTranslation } from 'react-i18next'
import type { Locale } from '@/types'

export function useLocale() {
  const { t, i18n } = useTranslation()
  const locale: Locale = i18n.language === 'zh' ? 'zh' : 'en'
  return { t, i18n, locale, isZh: locale === 'zh' }
}
