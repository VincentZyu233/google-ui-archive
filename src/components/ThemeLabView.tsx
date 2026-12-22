import { ArrowLeftRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  DYNAMIC_SEEDS,
  DynamicSeedId,
  ERAS,
  EnergyState,
  EraId,
  EraProfile,
  getDynamicSeedPalette,
  getResolvedPalette,
} from '../data/eras';
import { EraBadgeGlyph } from './EraGlyphs';
import { EraWidgetShowcase, SharedWidgetState } from './EraWidgetShowcase';
import { useI18n } from '../i18n';

interface ThemeLabViewProps {
  era: EraProfile;
  seedColor: DynamicSeedId;
  energyState: EnergyState;
  sharedState: SharedWidgetState;
  shellDark: boolean;
  onSelectEra: (id: EraId) => void;
  onSelectSeed: (seed: DynamicSeedId) => void;
  onChangeEnergyState: (state: EnergyState) => void;
  onUpdateState: (patch: Partial<SharedWidgetState>) => void;
  onSendToCompare: (eraId: EraId) => void;
}

const ENERGY_MODE_IDS: EnergyState[] = ['idle', 'listening', 'thinking'];

export function ThemeLabView({
  era,
  seedColor,
  energyState,
  sharedState,
  shellDark,
  onSelectEra,
  onSelectSeed,
  onChangeEnergyState,
  onUpdateState,
  onSendToCompare,
}: ThemeLabViewProps) {
  const { messages, format, getEraText } = useI18n();
  const eraText = getEraText(era.id);
  const palette = getResolvedPalette(era, seedColor, shellDark);
  const shellInk = shellDark ? '#F1F5F9' : '#1C1917';
  const shellMuted = shellDark ? '#94A3B8' : '#57534E';
  const shellBorder = shellDark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.12)';
  const shellAccent = palette.primary;
  const shellOnAccent = palette.onPrimary;
  const currentIdx = ERAS.findIndex((item) => item.id === era.id);
  const prevEra = ERAS[(currentIdx - 1 + ERAS.length) % ERAS.length];
  const nextEra = ERAS[(currentIdx + 1) % ERAS.length];
  const prevEraText = getEraText(prevEra.id);
  const nextEraText = getEraText(nextEra.id);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Compact Era Switcher Strip */}
      <div
        className="flex flex-col gap-3 border-b pb-6 sm:flex-row sm:items-center sm:justify-between"
        style={{ borderColor: shellBorder }}
      >
        <div
          className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0"
          role="tablist"
          aria-label={messages.lab.tablistAria}
        >
          {ERAS.map((item) => {
            const active = item.id === era.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectEra(item.id)}
                className="cursor-pointer whitespace-nowrap shrink-0 px-3.5 py-2 text-xs font-semibold transition-all"
                style={{
                  borderRadius: era.id === 'classic' || era.id === 'holo' ? '2px' : '9999px',
                  backgroundColor: active
                    ? shellAccent
                    : shellDark
                      ? 'rgba(255,255,255,0.08)'
                      : 'rgba(15,23,42,0.06)',
                  color: active ? shellOnAccent : shellInk,
                  transitionDuration: era.motionDuration,
                }}
              >
                {getEraText(item.id).shortName}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onSelectEra(prevEra.id)}
            aria-label={format(messages.lab.prevEraAria, { name: prevEraText.name })}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-opacity hover:opacity-80"
            style={{ borderColor: shellBorder, color: shellInk }}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <span
            className="min-w-12 text-center text-xs tabular-nums"
            style={{ fontFamily: 'var(--font-mono)', color: shellMuted }}
          >
            0{era.index} / 0{ERAS.length}
          </span>
          <button
            type="button"
            onClick={() => onSelectEra(nextEra.id)}
            aria-label={format(messages.lab.nextEraAria, { name: nextEraText.name })}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-opacity hover:opacity-80"
            style={{ borderColor: shellBorder, color: shellInk }}
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Asymmetric Split Layout */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left Editorial Info Column */}
        <section className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <EraBadgeGlyph eraId={era.id} color={shellAccent} />
            <div
              className="flex items-center gap-2 text-xs tabular-nums"
              style={{ fontFamily: 'var(--font-mono)', color: shellMuted }}
            >
              <span>{era.accession}</span>
              <span aria-hidden="true">·</span>
              <span>{era.years}</span>
            </div>
          </div>

          <div>
            <h1
              className="text-4xl font-semibold tracking-tight sm:text-5xl"
              style={{
                fontFamily: era.id === 'classic' ? 'Georgia, serif' : 'var(--font-display)',
                color: shellInk,
                textWrap: 'balance',
              }}
            >
              {eraText.name}
            </h1>
            <p
              className="mt-3 text-base font-medium"
              style={{ color: shellAccent }}
            >
              {eraText.metaphor}
            </p>
            <p
              className="mt-4 max-w-xl text-sm leading-relaxed sm:text-[15px]"
              style={{ color: shellMuted }}
            >
              {eraText.history}
            </p>
          </div>

          {/* Era-Specific Interactive Controls */}
          {era.hasDynamicColor && (
            <div
              className="border-y py-5"
              style={{ borderColor: shellBorder }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold" style={{ color: shellInk }}>
                  {messages.lab.dynamicSeedTitle}
                </span>
                <span className="text-xs" style={{ color: shellMuted }}>
                  {messages.seeds[seedColor]}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                {(Object.keys(DYNAMIC_SEEDS) as DynamicSeedId[]).map((seedId) => {
                  const seed = getDynamicSeedPalette(seedId, shellDark);
                  const active = seedColor === seedId;
                  return (
                    <button
                      key={seedId}
                      type="button"
                      onClick={() => onSelectSeed(seedId)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-transform active:scale-95"
                      style={{
                        borderColor: active ? seed.primary : shellBorder,
                        backgroundColor: active ? seed.primaryContainer : 'transparent',
                        color: active ? seed.onPrimaryContainer : shellInk,
                      }}
                    >
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: seed.swatch }}
                        aria-hidden="true"
                      />
                      <span>{messages.seeds[seedId]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {era.hasEnergy && (
            <div
              className="border-y py-5"
              style={{ borderColor: shellBorder }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold" style={{ color: shellInk }}>
                  {messages.lab.energyTitle}
                </span>
                <span className="text-xs" style={{ color: shellMuted }}>
                  {messages.energy[energyState].desc}
                </span>
              </div>
              <div className="mt-3 flex items-center gap-2">
                {ENERGY_MODE_IDS.map((modeId) => {
                  const active = energyState === modeId;
                  return (
                    <button
                      key={modeId}
                      type="button"
                      onClick={() => onChangeEnergyState(modeId)}
                      className="flex-1 cursor-pointer rounded-full border px-3 py-2 text-xs font-semibold transition-all"
                      style={{
                        borderColor: active ? shellAccent : shellBorder,
                        backgroundColor: active
                          ? shellDark
                            ? 'rgba(138,180,248,0.18)'
                            : 'rgba(26,115,232,0.1)'
                          : 'transparent',
                        color: active ? (shellDark ? '#FFFFFF' : '#0B57D0') : shellMuted,
                      }}
                    >
                      {messages.energy[modeId].label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {era.hasMorph && (
            <div
              className="border-y py-5"
              style={{ borderColor: shellBorder }}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold" style={{ color: shellInk }}>
                    {messages.lab.morphTitle}
                  </div>
                  <p className="mt-1 text-xs" style={{ color: shellMuted }}>
                    {messages.lab.morphDesc}
                  </p>
                </div>
                <span
                  className="expressive-morph-idle flex h-14 w-14 shrink-0 cursor-pointer items-center justify-center text-xl font-extrabold tabular-nums select-none"
                  style={{
                    backgroundColor: palette.primary,
                    color: palette.onPrimary,
                  }}
                >
                  26
                </span>
              </div>
            </div>
          )}

          {/* Core Principles List */}
          <dl
            className="divide-y"
            style={{ borderColor: shellBorder }}
          >
            {eraText.principles.map((principle, idx) => (
              <div key={principle.title} className="py-3.5">
                <dt
                  className="text-sm font-semibold"
                  style={{ color: shellInk }}
                >
                  0{idx + 1}. {principle.title}
                </dt>
                <dd
                  className="mt-1 text-xs leading-relaxed"
                  style={{ color: shellMuted }}
                >
                  {principle.detail}
                </dd>
              </div>
            ))}
          </dl>

          {/* Signature Color Palette Swatches */}
          <div>
            <div
              className="mb-2.5 text-xs font-medium"
              style={{ color: shellMuted }}
            >
              {messages.lab.swatchesTitle}
            </div>
            <div className="grid grid-cols-5 gap-2">
              {palette.swatches.map((sw) => (
                <div key={sw.name} className="flex flex-col gap-1.5">
                  <div
                    className="h-9 w-full border"
                    style={{
                      backgroundColor: sw.hex,
                      borderColor: shellDark ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.08)',
                      borderRadius: era.id === 'classic' || era.id === 'holo' ? '2px' : '10px',
                    }}
                  />
                  <div
                    className="truncate text-[11px] font-medium"
                    style={{ color: shellInk }}
                  >
                    {sw.name}
                  </div>
                  <div
                    className="text-[10px] tabular-nums"
                    style={{ fontFamily: 'var(--font-mono)', color: shellMuted }}
                  >
                    {sw.hex}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onSendToCompare(era.id)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-85"
              style={{ borderColor: shellBorder, color: shellInk }}
            >
              <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{messages.lab.compareAction}</span>
            </button>
          </div>
        </section>

        {/* Right Interactive Sandbox Column */}
        <section className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex items-center justify-between text-xs" style={{ color: shellMuted }}>
            <span>{messages.lab.sandboxHeader}</span>
            <span className="tabular-nums" style={{ fontFamily: 'var(--font-mono)' }}>
              {eraText.motionLabel} · {era.motionDuration}
            </span>
          </div>

          <EraWidgetShowcase
            era={era}
            seedColor={seedColor}
            energyState={energyState}
            onChangeEnergyState={onChangeEnergyState}
            sharedState={sharedState}
            onUpdateState={onUpdateState}
            darkMode={shellDark}
          />

          {/* Compact Technical Readout Strip */}
          <div
            className="grid grid-cols-1 gap-4 border-t pt-5 sm:grid-cols-3"
            style={{ borderColor: shellBorder }}
          >
            <div>
              <div className="text-[11px]" style={{ color: shellMuted }}>
                {messages.lab.specRadius}
              </div>
              <div className="mt-1 text-xs font-semibold" style={{ color: shellInk }}>
                {eraText.radiusLabel}
              </div>
            </div>
            <div>
              <div className="text-[11px]" style={{ color: shellMuted }}>
                {messages.lab.specElevation}
              </div>
              <div className="mt-1 text-xs font-semibold" style={{ color: shellInk }}>
                {eraText.elevationLabel}
              </div>
            </div>
            <div>
              <div className="text-[11px]" style={{ color: shellMuted }}>
                {messages.lab.specIcons}
              </div>
              <div className="mt-1 text-xs font-semibold" style={{ color: shellInk }}>
                {eraText.iconStyleLabel}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
