import { ArrowUpRight } from 'lucide-react';
import {
  DynamicSeedId,
  ERAS,
  EnergyState,
  EraId,
  getResolvedPalette,
} from '../data/eras';
import { EraBadgeGlyph } from './EraGlyphs';
import { EraWidgetShowcase, SharedWidgetState } from './EraWidgetShowcase';
import { useI18n } from '../i18n';

interface TimelineViewProps {
  seedColor: DynamicSeedId;
  energyState: EnergyState;
  sharedState: SharedWidgetState;
  darkMode: boolean;
  onUpdateState: (patch: Partial<SharedWidgetState>) => void;
  onOpenInLab: (id: EraId) => void;
  onComparePair: (leftId: EraId, rightId: EraId) => void;
}

export function TimelineView({
  seedColor,
  energyState,
  sharedState,
  darkMode,
  onUpdateState,
  onOpenInLab,
  onComparePair,
}: TimelineViewProps) {
  const { messages, format, getEraText } = useI18n();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Exhibition Header */}
      <header className="border-b border-stone-200 pb-8 dark:border-slate-800">
        <p className="text-xs text-stone-500 dark:text-slate-400" style={{ fontFamily: 'var(--font-mono)' }}>
          {messages.timeline.kicker}
        </p>
        <h1
          className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-stone-900 dark:text-slate-100 sm:text-5xl"
          style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
        >
          {messages.timeline.title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-stone-600 dark:text-slate-400 sm:text-base">
          {messages.timeline.description}
        </p>

        {/* Horizontal Era Jump Rail */}
        <nav aria-label={messages.timeline.jumpAria} className="mt-7 flex items-center gap-2 overflow-x-auto pb-1">
          {ERAS.map((era) => (
            <a
              key={era.id}
              href={`#era-${era.id}`}
              className="whitespace-nowrap shrink-0 border-b border-transparent px-3 py-1.5 text-xs font-medium text-stone-600 transition-colors hover:border-stone-900 hover:text-stone-900 dark:text-slate-400 dark:hover:border-slate-100 dark:hover:text-slate-100"
            >
              <span className="mr-1.5 tabular-nums text-stone-400 dark:text-slate-500" style={{ fontFamily: 'var(--font-mono)' }}>
                0{era.index}
              </span>
              {getEraText(era.id).shortName}
            </a>
          ))}
        </nav>
      </header>

      {/* Curatorial Exhibition Chapters */}
      <div className="divide-y divide-stone-200 dark:divide-slate-800">
        {ERAS.map((era, idx) => {
          const palette = getResolvedPalette(era, seedColor, darkMode);
          const eraText = getEraText(era.id);
          const nextCompareTarget = ERAS[(idx + 1) % ERAS.length];
          const nextTargetText = getEraText(nextCompareTarget.id);

          return (
            <article
              key={era.id}
              id={`era-${era.id}`}
              className="scroll-mt-20 grid grid-cols-1 gap-10 py-14 lg:grid-cols-12 lg:items-start"
            >
              {/* Left Monograph Text */}
              <div className="lg:col-span-5 flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <EraBadgeGlyph eraId={era.id} color={palette.primary} />
                  <div
                    className="flex items-center gap-2 text-xs text-stone-500 tabular-nums dark:text-slate-400"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    <span>{era.accession}</span>
                    <span aria-hidden="true">·</span>
                    <span>{era.years}</span>
                  </div>
                </div>

                <div>
                  <h2
                    className="text-3xl font-semibold tracking-tight text-stone-900 dark:text-slate-100"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {eraText.name}
                  </h2>
                  <p className="mt-1.5 text-xs text-stone-500 dark:text-slate-400">{eraText.englishName}</p>
                </div>

                <p className="max-w-prose text-sm leading-relaxed text-stone-700 dark:text-slate-300">
                  {eraText.history}
                </p>

                <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-stone-200 pt-5 text-xs dark:border-slate-800">
                  <div>
                    <dt className="text-stone-400 dark:text-slate-500">{messages.timeline.metaMetaphor}</dt>
                    <dd className="mt-1 font-medium text-stone-900 dark:text-slate-100">{eraText.metaphor}</dd>
                  </div>
                  <div>
                    <dt className="text-stone-400 dark:text-slate-500">{messages.timeline.metaMilestone}</dt>
                    <dd className="mt-1 font-medium text-stone-900 dark:text-slate-100">{eraText.keyMilestone}</dd>
                  </div>
                  <div>
                    <dt className="text-stone-400 dark:text-slate-500">{messages.timeline.metaRadius}</dt>
                    <dd className="mt-1 font-medium text-stone-900 dark:text-slate-100">{eraText.radiusLabel}</dd>
                  </div>
                  <div>
                    <dt className="text-stone-400 dark:text-slate-500">{messages.timeline.metaMotion}</dt>
                    <dd className="mt-1 font-medium text-stone-900 dark:text-slate-100">{eraText.motionLabel}</dd>
                  </div>
                </dl>

                {/* Signature Palette Bar */}
                <div>
                  <div className="mb-2 text-[11px] text-stone-400 dark:text-slate-500">
                    {messages.timeline.paletteLabel}
                  </div>
                  <div className="flex h-6 w-full overflow-hidden rounded-md border border-stone-200 dark:border-slate-700">
                    {palette.swatches.map((sw) => (
                      <div
                        key={sw.name}
                        className="h-full flex-1"
                        style={{ backgroundColor: sw.hex }}
                        title={`${sw.name} ${sw.hex}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Chapter Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenInLab(era.id)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-stone-900 px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-85 dark:bg-slate-100 dark:text-slate-950"
                  >
                    <span>{messages.timeline.openLab}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onComparePair(era.id, nextCompareTarget.id)}
                    className="cursor-pointer rounded-full border border-stone-300 px-4 py-2 text-xs font-semibold text-stone-800 transition-colors hover:bg-stone-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {format(messages.timeline.compareWith, { name: nextTargetText.shortName })}
                  </button>
                </div>
              </div>

              {/* Right Live Interactive Specimen */}
              <div className="lg:col-span-7">
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-slate-400">
                  <span>{format(messages.timeline.figPrefix, { index: era.index })}</span>
                  <span>{eraText.signatureComponents.join(' · ')}</span>
                </div>
                <EraWidgetShowcase
                  era={era}
                  seedColor={seedColor}
                  energyState={era.hasEnergy ? 'listening' : energyState}
                  sharedState={sharedState}
                  onUpdateState={onUpdateState}
                  darkMode={darkMode}
                  compact
                />
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
