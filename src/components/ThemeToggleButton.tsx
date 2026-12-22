import { useEffect, useRef, useState } from 'react';
import { Monitor, Moon, Sun, Check } from 'lucide-react';
import { useI18n } from '../i18n';

export type ThemeMode = 'system' | 'light' | 'dark';

interface ThemeToggleButtonProps {
  mode: ThemeMode;
  onChangeMode: (mode: ThemeMode) => void;
  resolvedDark: boolean;
}

const OPTION_ICONS: { id: ThemeMode; Icon: typeof Monitor }[] = [
  { id: 'system', Icon: Monitor },
  { id: 'light', Icon: Sun },
  { id: 'dark', Icon: Moon },
];

export function ThemeToggleButton({
  mode,
  onChangeMode,
  resolvedDark,
}: ThemeToggleButtonProps) {
  const { messages, format } = useI18n();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const options = OPTION_ICONS.map((item) => ({
    ...item,
    label: messages.theme[item.id],
  }));

  const current = options.find((item) => item.id === mode) ?? options[0];
  const CurrentIcon = current.Icon;

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative flex flex-col items-end">
      {open && (
        <div
          role="menu"
          aria-label={messages.theme.menuLabel}
          className="absolute bottom-12 right-0 flex w-36 flex-col overflow-hidden rounded-xl border border-stone-200 bg-white/95 p-1 text-stone-800 shadow-lg backdrop-blur-md dark:border-white/15 dark:bg-slate-900/95 dark:text-slate-100"
        >
          {options.map(({ id, label, Icon }) => {
            const active = mode === id;
            return (
              <button
                key={id}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => {
                  onChangeMode(id);
                  setOpen(false);
                }}
                className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-stone-100 text-stone-950 dark:bg-white/12 dark:text-white'
                    : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900 dark:text-slate-300 dark:hover:bg-white/6 dark:hover:text-white'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{label}</span>
                </span>
                {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={format(messages.theme.triggerAria, { label: current.label })}
        className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border px-3.5 text-xs font-semibold shadow-md backdrop-blur-md transition-transform duration-150 active:scale-95 ${
          resolvedDark
            ? 'border-white/15 bg-slate-900/90 text-slate-100 hover:bg-slate-800/95'
            : 'border-stone-200 bg-white/92 text-stone-800 hover:bg-stone-50'
        }`}
      >
        <CurrentIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span className="whitespace-nowrap">{current.label}</span>
      </button>
    </div>
  );
}
