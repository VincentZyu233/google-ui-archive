import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import {
  DynamicSeedId,
  ERAS,
  ERA_MAP,
  EraId,
  buildTokenExportCss,
  buildTokenExportJson,
} from '../data/eras';

interface ExportModalProps {
  open: boolean;
  eraId: EraId;
  seedColor: DynamicSeedId;
  darkMode: boolean;
  onChangeEra: (id: EraId) => void;
  onClose: () => void;
}

export function ExportModal({
  open,
  eraId,
  seedColor,
  darkMode,
  onChangeEra,
  onClose,
}: ExportModalProps) {
  const [format, setFormat] = useState<'css' | 'json'>('css');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const era = ERA_MAP[eraId];
  const code = format === 'css'
    ? buildTokenExportCss(era, seedColor, darkMode)
    : buildTokenExportJson(era, seedColor, darkMode);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
    >
      <div
        className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div>
            <h2 id="export-modal-title" className="text-base font-semibold">
              导出设计 Token
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {era.name} · {era.years}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭弹窗"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-3 dark:border-slate-800">
          <select
            value={eraId}
            onChange={(e) => onChangeEra(e.target.value as EraId)}
            aria-label="选择要导出的时代"
            className="cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            {ERAS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} ({item.years})
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1 rounded-full bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setFormat('css')}
              className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                format === 'css'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              CSS 变量
            </button>
            <button
              type="button"
              onClick={() => setFormat('json')}
              className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                format === 'json'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              JSON
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-slate-950 p-5">
          <pre
            className="text-xs leading-relaxed text-slate-100"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <code>{code}</code>
          </pre>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-slate-200 px-6 py-3.5 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-full px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            关闭
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:bg-slate-100 dark:text-slate-950"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>已复制</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>复制代码</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
