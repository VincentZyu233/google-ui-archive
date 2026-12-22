import { Download, ExternalLink } from 'lucide-react';
import { DynamicSeedId, ERAS, EraId, getResolvedPalette } from '../data/eras';
import { useI18n } from '../i18n';

interface SpecMatrixViewProps {
  seedColor: DynamicSeedId;
  darkMode: boolean;
  onSelectExportEra: (id: EraId) => void;
  onOpenInLab: (id: EraId) => void;
}

export function SpecMatrixView({
  seedColor,
  darkMode,
  onSelectExportEra,
  onOpenInLab,
}: SpecMatrixViewProps) {
  const { messages, getEraText } = useI18n();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="border-b border-stone-200 pb-6 dark:border-slate-800">
        <p className="text-xs text-stone-500 dark:text-slate-400" style={{ fontFamily: 'var(--font-mono)' }}>
          {messages.spec.kicker}
        </p>
        <h1
          className="mt-2 text-3xl font-semibold tracking-tight text-stone-900 dark:text-slate-100 sm:text-4xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {messages.spec.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-stone-600 dark:text-slate-400">
          {messages.spec.description}
        </p>
      </header>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[960px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-stone-300 text-stone-500 dark:border-slate-700 dark:text-slate-400">
              <th className="py-3 pr-4 font-medium">{messages.spec.colEra}</th>
              <th className="py-3 px-3 font-medium">{messages.spec.colYears}</th>
              <th className="py-3 px-3 font-medium">{messages.spec.colMetaphor}</th>
              <th className="py-3 px-3 font-medium">{messages.spec.colPalette}</th>
              <th className="py-3 px-3 font-medium">{messages.spec.colRadius}</th>
              <th className="py-3 px-3 font-medium">{messages.spec.colElevation}</th>
              <th className="py-3 px-3 font-medium">{messages.spec.colMotion}</th>
              <th className="py-3 pl-3 text-right font-medium">{messages.spec.colAction}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-200 dark:divide-slate-800">
            {ERAS.map((era) => {
              const p = getResolvedPalette(era, seedColor, darkMode);
              const eraText = getEraText(era.id);
              return (
                <tr key={era.id} className="transition-colors hover:bg-stone-50 dark:hover:bg-slate-900/70">
                  <td className="py-4 pr-4">
                    <button
                      type="button"
                      onClick={() => onOpenInLab(era.id)}
                      className="cursor-pointer text-left text-sm font-semibold text-stone-900 hover:underline dark:text-slate-100"
                    >
                      {eraText.name}
                    </button>
                  </td>
                  <td
                    className="py-4 px-3 whitespace-nowrap tabular-nums text-stone-600 dark:text-slate-400"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {era.years}
                  </td>
                  <td className="py-4 px-3 text-stone-700 dark:text-slate-300">{eraText.metaphor}</td>
                  <td className="py-4 px-3">
                    <div className="flex items-center gap-1">
                      {p.swatches.slice(0, 4).map((sw) => (
                        <span
                          key={sw.name}
                          title={`${sw.name} ${sw.hex}`}
                          className="h-4 w-4 rounded-sm border border-black/10 dark:border-white/15"
                          style={{ backgroundColor: sw.hex }}
                        />
                      ))}
                    </div>
                  </td>
                  <td
                    className="py-4 px-3 whitespace-nowrap tabular-nums text-stone-700 dark:text-slate-300"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {era.radiusButton} / {era.radiusCard}
                  </td>
                  <td className="py-4 px-3 text-stone-700 dark:text-slate-300">{eraText.elevationLabel}</td>
                  <td
                    className="py-4 px-3 text-stone-700 tabular-nums dark:text-slate-300"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {era.motionDuration} · {eraText.motionLabel}
                  </td>
                  <td className="py-4 pl-3 text-right">
                    <button
                      type="button"
                      onClick={() => onSelectExportEra(era.id)}
                      className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-stone-300 px-3 py-1.5 font-semibold text-stone-800 transition-colors hover:bg-stone-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <Download className="h-3 w-3" aria-hidden="true" />
                      <span>{messages.common.export}</span>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* GitHub Pages Deployment Guide Section */}
      <section className="mt-14 border-t border-stone-200 pt-8 dark:border-slate-800">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h2
            className="text-xl font-semibold text-stone-900 dark:text-slate-100"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {messages.spec.deployTitle}
          </h2>
          <a
            href="https://pages.github.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-stone-600 hover:text-stone-900 dark:text-slate-400 dark:hover:text-slate-100"
          >
            <span>{messages.spec.deployDocs}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-3 text-xs leading-relaxed text-stone-600 dark:text-slate-400">
          <div className="border-t border-stone-200 pt-3 dark:border-slate-800">
            <div className="font-semibold text-stone-900 dark:text-slate-100">
              {messages.spec.deploySteps.step1Title}
            </div>
            <p className="mt-1.5">{messages.spec.deploySteps.step1Body}</p>
          </div>
          <div className="border-t border-stone-200 pt-3 dark:border-slate-800">
            <div className="font-semibold text-stone-900 dark:text-slate-100">
              {messages.spec.deploySteps.step2Title}
            </div>
            <p className="mt-1.5">{messages.spec.deploySteps.step2Body}</p>
          </div>
          <div className="border-t border-stone-200 pt-3 dark:border-slate-800">
            <div className="font-semibold text-stone-900 dark:text-slate-100">
              {messages.spec.deploySteps.step3Title}
            </div>
            <p className="mt-1.5">{messages.spec.deploySteps.step3Body}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
