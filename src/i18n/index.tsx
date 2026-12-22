import React, { createContext, useCallback, useContext, useEffect, useMemo } from 'react';
import { EraId } from '../data/eras';
import { usePersistentState } from '../hooks/usePersistentState';
import { enUS } from './locales/en-US';
import { zhCN } from './locales/zh-CN';
import { zhTW } from './locales/zh-TW';
import {
  DEFAULT_LOCALE,
  EraLocalizedContent,
  Locale,
  LocaleMeta,
  SUPPORTED_LOCALES,
  TranslationMessages,
} from './types';

export type { EraLocalizedContent, Locale, LocaleMeta, TranslationMessages };
export { DEFAULT_LOCALE, SUPPORTED_LOCALES };

/**
 * Registry mapping every `Locale` code to its typed dictionary.
 * TypeScript enforces completeness whenever a new locale is added to `Locale`.
 */
const LOCALE_MESSAGES: Record<Locale, TranslationMessages> = {
  'zh-CN': zhCN,
  'zh-TW': zhTW,
  'en-US': enUS,
};

function detectBrowserLocale(): Locale {
  if (typeof navigator === 'undefined') return DEFAULT_LOCALE;
  const candidates =
    navigator.languages && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language];

  for (const raw of candidates) {
    if (!raw) continue;
    const normalized = raw.toLowerCase();
    const exact = SUPPORTED_LOCALES.find((item) => item.code.toLowerCase() === normalized);
    if (exact) return exact.code;
    const prefixed = SUPPORTED_LOCALES.find((item) =>
      item.matchPrefixes.some((prefix) => normalized.startsWith(prefix))
    );
    if (prefixed) return prefixed.code;
    if (normalized.startsWith('zh')) return 'zh-CN';
  }
  return DEFAULT_LOCALE;
}

export function formatMessage(
  template: string,
  params?: Record<string, string | number>
): string {
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in params ? String(params[key]) : `{${key}}`
  );
}

interface I18nContextValue {
  locale: Locale;
  localeMeta: LocaleMeta;
  locales: LocaleMeta[];
  setLocale: (locale: Locale) => void;
  messages: TranslationMessages;
  format: (template: string, params?: Record<string, string | number>) => string;
  getEraText: (id: EraId) => EraLocalizedContent;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [storedLocale, setStoredLocale] = usePersistentState<Locale>(
    'gui_archive_locale',
    detectBrowserLocale()
  );

  const locale: Locale = storedLocale in LOCALE_MESSAGES ? storedLocale : DEFAULT_LOCALE;
  const messages = LOCALE_MESSAGES[locale];
  const localeMeta =
    SUPPORTED_LOCALES.find((item) => item.code === locale) ?? SUPPORTED_LOCALES[0];

  useEffect(() => {
    document.documentElement.lang = localeMeta.htmlLang;
    document.title = messages.meta.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', messages.meta.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', messages.meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', messages.meta.description);
  }, [localeMeta.htmlLang, messages.meta.title, messages.meta.description]);

  const setLocale = useCallback(
    (next: Locale) => {
      if (next in LOCALE_MESSAGES) {
        setStoredLocale(next);
      }
    },
    [setStoredLocale]
  );

  const getEraText = useCallback((id: EraId) => messages.eras[id], [messages]);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      localeMeta,
      locales: SUPPORTED_LOCALES,
      setLocale,
      messages,
      format: formatMessage,
      getEraText,
    }),
    [locale, localeMeta, setLocale, messages, getEraText]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return ctx;
}
