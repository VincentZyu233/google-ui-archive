import { Download, Github } from 'lucide-react';
import { ViewMode } from '../data/eras';
import { useI18n } from '../i18n';

interface TopBarProps {
  activeView: ViewMode;
  onChangeView: (view: ViewMode) => void;
  onOpenExport: () => void;
  darkSurface: boolean;
  accentColor: string;
  accentInk: string;
}

export function TopBar({
  activeView,
  onChangeView,
  onOpenExport,
  darkSurface,
  accentColor,
  accentInk,
}: TopBarProps) {
  const { messages } = useI18n();
  const navItems: { id: ViewMode; label: string }[] = [
    { id: 'lab', label: messages.nav.lab },
    { id: 'compare', label: messages.nav.compare },
    { id: 'timeline', label: messages.nav.timeline },
    { id: 'spec', label: messages.nav.spec },
  ];

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-300"
      style={{
        backgroundColor: darkSurface ? 'rgba(11, 14, 20, 0.86)' : 'rgba(255, 255, 255, 0.88)',
        borderColor: darkSurface ? 'rgba(255, 255, 255, 0.1)' : 'rgba(15, 23, 42, 0.08)',
        color: darkSurface ? '#F3F4F6' : '#111827',
      }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: GitHub link + single-line brand wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="https://github.com/SomeVincentZyuMaths/google-ui-archive"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-opacity hover:opacity-80"
            style={{
              borderColor: darkSurface ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.12)',
              color: darkSurface ? '#F3F4F6' : '#111827',
            }}
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="https://github.com/SomeVincentZyuMaths/google-ui-archive"
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap shrink-0 cursor-pointer text-left text-lg font-semibold tracking-tight transition-opacity hover:opacity-80"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {messages.common.brand}
          </a>
        </div>

        {/* Zone 2: Four concise single-line navigation links */}
        <nav aria-label={messages.nav.ariaLabel} className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeView(item.id)}
                className="relative cursor-pointer whitespace-nowrap shrink-0 py-1.5 text-sm font-medium transition-opacity"
                style={{
                  color: active
                    ? darkSurface
                      ? '#FFFFFF'
                      : '#0F172A'
                    : darkSurface
                      ? 'rgba(243,244,246,0.68)'
                      : 'rgba(15,23,42,0.62)',
                }}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full transition-transform duration-200 origin-left"
                  style={{
                    backgroundColor: accentColor,
                    transform: active ? 'scaleX(1)' : 'scaleX(0)',
                  }}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: One primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenExport}
            className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-transform duration-150 active:scale-95"
            style={{
              backgroundColor: accentColor,
              color: accentInk,
            }}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{messages.common.exportToken}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
