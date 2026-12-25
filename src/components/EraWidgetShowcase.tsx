import { useState } from 'react';
import {
  Bell,
  Bookmark,
  Check,
  Compass,
  Home,
  Mail,
  Mic,
  Plus,
  Search,
  Send,
  SlidersHorizontal,
  User,
} from 'lucide-react';
import {
  DynamicSeedId,
  EnergyState,
  EraProfile,
  getResolvedPalette,
} from '../data/eras';
import { ClassicSearchWordmark, EnergyGMark } from './EraGlyphs';
import { RippleButton } from './RippleSurface';
import { useI18n } from '../i18n';

export interface SharedWidgetState {
  query: string;
  notificationsOn: boolean;
  sliderValue: number;
  selectedTab: number;
  checkedIds: string[];
  bookmarked: boolean;
  fabCount: number;
}

interface EraWidgetShowcaseProps {
  era: EraProfile;
  seedColor: DynamicSeedId;
  energyState: EnergyState;
  onChangeEnergyState?: (state: EnergyState) => void;
  sharedState: SharedWidgetState;
  onUpdateState: (patch: Partial<SharedWidgetState>) => void;
  darkMode?: boolean;
  compact?: boolean;
  hideHeaderControls?: boolean;
}

const SAMPLE_ITEM_IDS = ['tokens', 'motion', 'layout'] as const;

export function EraWidgetShowcase({
  era,
  seedColor,
  energyState,
  onChangeEnergyState,
  sharedState,
  onUpdateState,
  darkMode = false,
  compact = false,
  hideHeaderControls = false,
}: EraWidgetShowcaseProps) {
  const { messages, format, getEraText } = useI18n();
  const eraText = getEraText(era.id);
  const w = messages.widget;
  const effectiveDark = darkMode;
  const palette = getResolvedPalette(era, seedColor, darkMode);
  const [inputFocused, setInputFocused] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const isClassic = era.id === 'classic';
  const isHolo = era.id === 'holo';
  const isMd1 = era.id === 'md1';
  const isMd2 = era.id === 'md2';
  const isMd3 = era.id === 'md3';
  const isExpressive = era.id === 'expressive';
  const isEnergy = era.id === 'energy';

  const activeEnergy: EnergyState = isEnergy
    ? inputFocused && energyState === 'idle'
      ? 'listening'
      : energyState
    : 'idle';

  const classicBtnBg = effectiveDark
    ? 'linear-gradient(180deg, #323741 0%, #242830 100%)'
    : 'linear-gradient(180deg, #F8F8F8 0%, #DFDFDF 100%)';
  const classicBtnBorder = effectiveDark ? '#454C59' : '#9A9A9A';
  const classicBtnShadow = effectiveDark
    ? 'inset 0 1px 0 rgba(255,255,255,0.08)'
    : 'inset 0 1px 0 rgba(255,255,255,0.9)';
  const classicLink = effectiveDark ? '#7AB2FF' : '#1122CC';
  const classicUrl = effectiveDark ? '#63C776' : '#008000';
  const md2Border = effectiveDark ? '#3C4043' : '#DADCE0';

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 1800);
  };

  const toggleItem = (id: string) => {
    const exists = sharedState.checkedIds.includes(id);
    const next = exists
      ? sharedState.checkedIds.filter((item) => item !== id)
      : [...sharedState.checkedIds, id];
    onUpdateState({ checkedIds: next });
  };

  const handlePrimaryAction = () => {
    onUpdateState({ fabCount: sharedState.fabCount + 1 });
    if (isEnergy) {
      onChangeEnergyState?.(energyState === 'thinking' ? 'idle' : 'thinking');
      showToast(energyState === 'thinking' ? w.energyIdleToast : w.energyThinkingToast);
    } else {
      showToast(
        format(w.primaryToast, { era: eraText.shortName, count: sharedState.fabCount + 1 })
      );
    }
  };

  return (
    <div
      data-preview-target="showcase"
      className="relative flex flex-col justify-between overflow-hidden transition-colors"
      style={{
        fontFamily: era.widgetFontFamily,
        backgroundColor: palette.pageBg,
        color: palette.text,
        borderRadius: isClassic ? '2px' : isHolo ? '2px' : era.radiusCard,
        border: isClassic
          ? `1px solid ${palette.pageBorder}`
          : isHolo
            ? `1px solid ${palette.pageBorder}`
            : isMd2
              ? `1px solid ${md2Border}`
              : isEnergy
                ? effectiveDark
                  ? '1px solid rgba(255,255,255,0.08)'
                  : '1px solid #DCE2EC'
                : isMd1
                  ? effectiveDark
                    ? '1px solid #2F2F2F'
                    : 'none'
                  : `1px solid ${palette.divider}`,
        boxShadow: isMd1
          ? effectiveDark
            ? '0 8px 24px rgba(0,0,0,0.45)'
            : era.elevationCard
          : isEnergy
            ? effectiveDark
              ? '0 16px 40px rgba(0,0,0,0.45)'
              : '0 8px 28px rgba(15,23,42,0.08)'
            : 'none',
        transitionDuration: era.motionDuration,
        transitionTimingFunction: era.motionCurve,
      }}
    >
      {/* Era-specific Top Chrome / App Bar */}
      <div
        className="flex items-center justify-between gap-4 px-4 sm:px-5"
        style={{
          height: isClassic ? '48px' : isHolo ? '52px' : isMd1 ? '56px' : '58px',
          backgroundColor: isClassic
            ? palette.surfaceElevated
            : isHolo
              ? effectiveDark
                ? '#1C1F22'
                : '#EAEAEA'
              : isMd1
                ? effectiveDark
                  ? '#283593'
                  : palette.primary
                : isMd2
                  ? palette.surface
                  : isEnergy
                    ? effectiveDark
                      ? 'rgba(20, 25, 35, 0.92)'
                      : 'rgba(255, 255, 255, 0.92)'
                    : palette.surfaceElevated,
          color: isMd1 ? '#FFFFFF' : palette.text,
          borderBottom: isClassic
            ? `1px solid ${palette.divider}`
            : isHolo
              ? '2px solid #33B5E5'
              : isMd2
                ? `1px solid ${md2Border}`
                : isEnergy
                  ? effectiveDark
                    ? '1px solid rgba(255,255,255,0.07)'
                    : '1px solid #E2E8F0'
                  : 'none',
          boxShadow: isMd1 ? '0 2px 4px rgba(0,0,0,0.28)' : 'none',
        }}
      >
        <div className="flex items-center gap-3 min-w-0">
          {isClassic ? (
            <ClassicSearchWordmark dark={effectiveDark} />
          ) : isEnergy ? (
            <div className="flex items-center gap-2.5 min-w-0">
              <EnergyGMark size={20} />
              <span
                className="truncate text-sm font-semibold tracking-tight"
                style={{ color: palette.text }}
              >
                {w.energyTitle}
              </span>
            </div>
          ) : (
            <span
              className="truncate text-sm font-semibold tracking-tight"
              style={{
                fontWeight: isExpressive ? 800 : 600,
                letterSpacing: isHolo ? '0.02em' : '-0.01em',
              }}
            >
              {isHolo
                ? effectiveDark
                  ? w.holoDarkLabel
                  : w.holoLightLabel
                : w.workspaceTitle}
            </span>
          )}
        </div>

        {!hideHeaderControls && (
          <div className="flex items-center gap-2 shrink-0">
            <span
              className="tabular-nums text-xs"
              style={{
                fontFamily: 'var(--font-mono)',
                color: isMd1 ? 'rgba(255,255,255,0.85)' : palette.textMuted,
              }}
            >
              {era.years}
            </span>
            <button
              type="button"
              onClick={() => onUpdateState({ notificationsOn: !sharedState.notificationsOn })}
              aria-label={w.toggleNotifAria}
              className="flex h-8 w-8 cursor-pointer items-center justify-center transition-colors"
              style={{
                borderRadius: isClassic ? '2px' : isHolo ? '1px' : '9999px',
                backgroundColor: sharedState.notificationsOn
                  ? isMd1
                    ? 'rgba(255,255,255,0.2)'
                    : palette.accentSoft
                  : 'transparent',
                color: isMd1
                  ? '#FFFFFF'
                  : sharedState.notificationsOn
                    ? isHolo || isEnergy
                      ? palette.primary
                      : palette.onAccentSoft
                    : palette.textMuted,
              }}
            >
              <Bell className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Main Interactive Body */}
      <div className={`flex flex-col ${compact ? 'gap-4 p-4' : 'gap-5 p-5 sm:p-6'}`}>
        {/* 1. Search / Ask Anything Bar */}
        <div
          className={isEnergy ? 'energy-shell' : ''}
          data-energy={isEnergy ? activeEnergy : undefined}
        >
          <div
            className="flex items-center gap-2.5 px-3.5 transition-all"
            style={{
              minHeight: isClassic ? '36px' : isEnergy ? '50px' : '44px',
              backgroundColor: isHolo
                ? 'transparent'
                : isEnergy
                  ? effectiveDark
                    ? '#141923'
                    : '#FFFFFF'
                  : palette.surface,
              borderRadius: isEnergy ? '25px' : era.radiusInput,
              border: isClassic
                ? `1px solid ${classicBtnBorder}`
                : isHolo
                  ? 'none'
                  : isMd2
                    ? `1px solid ${md2Border}`
                    : isEnergy
                      ? effectiveDark
                        ? '1px solid rgba(255,255,255,0.12)'
                        : '1px solid #DCE2EC'
                      : isMd1
                        ? effectiveDark
                          ? '1px solid #383838'
                          : 'none'
                        : `1px solid ${palette.divider}`,
              borderBottom: isHolo
                ? inputFocused
                  ? '2px solid #33B5E5'
                  : effectiveDark
                    ? '2px solid #5A636A'
                    : '2px solid #999999'
                : undefined,
              boxShadow: isClassic
                ? effectiveDark
                  ? 'inset 0 1px 2px rgba(0,0,0,0.4)'
                  : 'inset 0 1px 2px rgba(0,0,0,0.08)'
                : isMd1
                  ? '0 2px 4px rgba(0,0,0,0.22)'
                  : isMd2
                    ? effectiveDark
                      ? '0 1px 3px rgba(0,0,0,0.35)'
                      : '0 1px 3px rgba(60,64,67,0.12)'
                    : 'none',
            }}
          >
            {isEnergy ? (
              <EnergyGMark size={18} />
            ) : (
              <Search
                className="h-4 w-4 shrink-0"
                style={{
                  color: isHolo
                    ? effectiveDark
                      ? '#33B5E5'
                      : '#0099CC'
                    : palette.textMuted,
                }}
                aria-hidden="true"
              />
            )}
            <input
              type="text"
              value={sharedState.query}
              onFocus={() => setInputFocused(true)}
              onBlur={() => setInputFocused(false)}
              onChange={(e) => onUpdateState({ query: e.target.value })}
              placeholder={
                isClassic
                  ? w.searchClassicPlaceholder
                  : isEnergy
                    ? w.searchEnergyPlaceholder
                    : w.searchDefaultPlaceholder
              }
              aria-label={w.searchInputAria}
              className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:opacity-60"
              style={{ color: palette.text }}
            />
            {isEnergy && activeEnergy === 'thinking' ? (
              <div className="flex items-center gap-0.5 shrink-0 px-1" aria-label={w.thinkingAria}>
                {[0, 1, 2].map((idx) => (
                  <span
                    key={idx}
                    className="energy-bar h-3.5 w-1 rounded-full"
                    style={{
                      backgroundColor: effectiveDark
                        ? idx === 0
                          ? '#8AB4F8'
                          : idx === 1
                            ? '#C58AF9'
                            : '#FDD663'
                        : idx === 0
                          ? '#1A73E8'
                          : idx === 1
                            ? '#7C4DFF'
                            : '#E37400',
                      animationDelay: `${idx * 140}ms`,
                    }}
                  />
                ))}
              </div>
            ) : isEnergy ? (
              <button
                type="button"
                onClick={() =>
                  onChangeEnergyState?.(energyState === 'listening' ? 'idle' : 'listening')
                }
                aria-label={w.toggleListeningAria}
                className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors ${
                  effectiveDark ? 'hover:bg-white/10' : 'hover:bg-slate-900/5'
                }`}
                style={{
                  color:
                    activeEnergy === 'listening'
                      ? effectiveDark
                        ? '#8AB4F8'
                        : '#1A73E8'
                      : palette.textMuted,
                }}
              >
                <Mic className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <SlidersHorizontal
                className="h-3.5 w-3.5 shrink-0"
                style={{ color: palette.textMuted }}
                aria-hidden="true"
              />
            )}
          </div>
        </div>

        {/* Classic Search Buttons Row */}
        {isClassic && (
          <div className="flex flex-wrap items-center gap-2 -mt-1">
            <button
              type="button"
              onClick={handlePrimaryAction}
              className="cursor-pointer px-3.5 py-1.5 text-xs font-medium active:translate-y-px"
              style={{
                background: classicBtnBg,
                border: `1px solid ${classicBtnBorder}`,
                color: palette.text,
                borderRadius: '2px',
                boxShadow: classicBtnShadow,
              }}
            >
              {w.classicSearchBtn}
            </button>
            <button
              type="button"
              onClick={() => showToast(w.classicLuckyToast)}
              className="cursor-pointer px-3.5 py-1.5 text-xs font-medium active:translate-y-px"
              style={{
                background: classicBtnBg,
                border: `1px solid ${classicBtnBorder}`,
                color: palette.text,
                borderRadius: '2px',
                boxShadow: classicBtnShadow,
              }}
            >
              {w.classicLuckyBtn}
            </button>
            <span className="ml-auto text-xs underline" style={{ color: classicLink }}>
              {w.classicAdvancedLink}
            </span>
          </div>
        )}

        {/* 2. Button Matrix */}
        {!isClassic && (
          <div className="flex flex-wrap items-center gap-2.5">
            <RippleButton
              type="button"
              enabled={era.hasRipple}
              onClick={handlePrimaryAction}
              className={`px-4 py-2 text-xs font-semibold transition-all ${
                isExpressive ? 'expressive-morph-idle' : 'active:scale-95'
              }`}
              style={{
                backgroundColor: palette.primary,
                color: palette.onPrimary,
                borderRadius: era.radiusButton,
                letterSpacing: isMd1 || isHolo ? '0.04em' : '0em',
                boxShadow: isMd1
                  ? '0 2px 5px rgba(0,0,0,0.32)'
                  : isMd2
                    ? '0 1px 2px rgba(0,0,0,0.28)'
                    : isEnergy && activeEnergy !== 'idle'
                      ? effectiveDark
                        ? '0 0 18px rgba(138,180,248,0.32)'
                        : '0 4px 14px rgba(26,115,232,0.28)'
                      : 'none',
                transitionDuration: era.motionDuration,
                transitionTimingFunction: era.motionCurve,
              }}
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {isMd1 || isHolo
                  ? w.primaryBtnClassicOrHolo
                  : isEnergy
                    ? w.primaryBtnEnergy
                    : w.primaryBtnDefault}
              </span>
            </RippleButton>

            <RippleButton
              type="button"
              enabled={era.hasRipple}
              rippleColor={palette.primary}
              onClick={() => onUpdateState({ bookmarked: !sharedState.bookmarked })}
              className="px-4 py-2 text-xs font-semibold transition-all active:scale-95"
              style={{
                backgroundColor: isHolo
                  ? effectiveDark
                    ? '#23272B'
                    : '#FFFFFF'
                  : isMd1
                    ? 'transparent'
                    : isMd2
                      ? palette.surface
                      : palette.accentSoft,
                color: isHolo
                  ? effectiveDark
                    ? '#F5F7F9'
                    : '#222222'
                  : isMd1 || isMd2
                    ? palette.primary
                    : palette.onAccentSoft,
                borderRadius: era.radiusButton,
                border: isHolo
                  ? effectiveDark
                    ? '1px solid #3E454C'
                    : '1px solid #BBBBBB'
                  : isMd2
                    ? `1px solid ${md2Border}`
                    : isEnergy
                      ? effectiveDark
                        ? '1px solid rgba(255,255,255,0.12)'
                        : '1px solid #DCE2EC'
                      : '1px solid transparent',
              }}
            >
              <Bookmark
                className="h-3.5 w-3.5"
                fill={sharedState.bookmarked ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
              <span>{sharedState.bookmarked ? w.secondaryBtnSaved : w.secondaryBtnDefault}</span>
            </RippleButton>

            <RippleButton
              type="button"
              enabled={era.hasRipple}
              rippleColor={palette.primary}
              onClick={() => showToast(format(w.learnMoreToast, { era: eraText.shortName }))}
              className="px-3 py-2 text-xs font-semibold transition-opacity hover:opacity-80"
              style={{
                backgroundColor: 'transparent',
                color: palette.primary,
                borderRadius: era.radiusButton,
              }}
            >
              {w.learnMore}
            </RippleButton>
          </div>
        )}

        {/* 3. Segmented Tab Bar */}
        <div
          className="flex items-center"
          role="tablist"
          aria-label={w.contentTabsAria}
          style={{
            gap: isExpressive ? '6px' : isClassic ? '4px' : '0px',
            borderBottom: isHolo || isMd1 || isMd2 || isClassic ? `1px solid ${palette.divider}` : 'none',
            backgroundColor: isMd3 || isEnergy ? palette.surfaceSubtle : 'transparent',
            borderRadius: isMd3 || isEnergy ? '9999px' : '0px',
            padding: isMd3 || isEnergy ? '4px' : '0px',
          }}
        >
          {w.tabs.map((label, idx) => {
            const active = sharedState.selectedTab === idx;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onUpdateState({ selectedTab: idx })}
                className="relative flex-1 cursor-pointer whitespace-nowrap px-3 py-2 text-xs font-semibold transition-all"
                style={{
                  borderRadius: isExpressive
                    ? active
                      ? '9999px'
                      : '10px'
                    : isMd3 || isEnergy
                      ? '9999px'
                      : isClassic
                        ? '2px 2px 0 0'
                        : '0px',
                  backgroundColor: active
                    ? isClassic
                      ? palette.surface
                      : isMd3
                        ? effectiveDark
                          ? palette.accentSoft
                          : palette.surface
                        : isEnergy
                          ? effectiveDark
                            ? '#232B3B'
                            : '#FFFFFF'
                          : isExpressive
                            ? palette.primary
                            : 'transparent'
                    : isExpressive
                      ? palette.accentSoft
                      : 'transparent',
                  color: active
                    ? isClassic
                      ? classicLink
                      : isMd3 && effectiveDark
                        ? palette.onAccentSoft
                        : isExpressive
                          ? palette.onPrimary
                          : isEnergy
                            ? effectiveDark
                              ? '#FFFFFF'
                              : '#1A73E8'
                            : palette.primary
                    : palette.textMuted,
                  boxShadow:
                    isEnergy && active && !effectiveDark
                      ? '0 1px 2px rgba(15,23,42,0.08)'
                      : undefined,
                  border:
                    isClassic && active
                      ? `1px solid ${palette.pageBorder}`
                      : isClassic
                        ? '1px solid transparent'
                        : 'none',
                  borderBottom:
                    isClassic && active
                      ? `1px solid ${palette.surface}`
                      : isHolo && active
                        ? effectiveDark
                          ? '3px solid #33B5E5'
                          : '3px solid #0099CC'
                        : isMd1 && active
                          ? `2px solid ${palette.accent}`
                          : isMd2 && active
                            ? `2px solid ${palette.primary}`
                            : undefined,
                  marginBottom: isClassic && active ? '-1px' : '0px',
                  transitionDuration: era.motionDuration,
                  transitionTimingFunction: era.motionCurve,
                }}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* 4. Featured Card + Task Checklist */}
        <div
          className="flex flex-col gap-3 p-4 transition-all"
          style={{
            backgroundColor: isEnergy
              ? effectiveDark
                ? 'rgba(20, 25, 35, 0.9)'
                : '#FFFFFF'
              : isHolo
                ? effectiveDark
                  ? '#181B1E'
                  : '#FFFFFF'
                : palette.surface,
            borderRadius: isExpressive ? '28px' : era.radiusCard,
            border: isClassic
              ? `1px solid ${palette.divider}`
              : isHolo
                ? effectiveDark
                  ? '1px solid #2C3136'
                  : '1px solid #CCCCCC'
                : isMd2
                  ? `1px solid ${md2Border}`
                  : isEnergy
                    ? effectiveDark
                      ? '1px solid rgba(255,255,255,0.08)'
                      : '1px solid #DCE2EC'
                    : isMd1 && effectiveDark
                      ? '1px solid #333333'
                      : 'none',
            boxShadow: isMd1
              ? effectiveDark
                ? '0 2px 10px rgba(0,0,0,0.4)'
                : era.elevationCard
              : isMd2
                ? effectiveDark
                  ? '0 1px 3px rgba(0,0,0,0.3)'
                  : era.elevationCard
                : isEnergy
                  ? effectiveDark
                    ? 'none'
                    : '0 2px 8px rgba(15,23,42,0.04)'
                  : isExpressive
                    ? era.elevationCard
                    : 'none',
          }}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div
                className="text-sm font-semibold"
                style={{
                  color: isClassic ? classicLink : palette.text,
                  textDecoration: isClassic ? 'underline' : 'none',
                  fontWeight: isExpressive ? 800 : 600,
                }}
              >
                {isClassic
                  ? w.classicCardTitle
                  : isEnergy
                    ? w.energyCardTitle
                    : format(w.defaultCardTitle, { tab: w.tabs[sharedState.selectedTab] ?? w.tabs[0] })}
              </div>
              {isClassic && (
                <div className="mt-0.5 text-[11px]" style={{ color: classicUrl }}>
                  https://design.google/archive/classic
                </div>
              )}
              <p className="mt-1 text-xs leading-relaxed" style={{ color: palette.textMuted }}>
                {eraText.tagline}
              </p>
            </div>
            <div
              className={`flex shrink-0 items-center justify-center tabular-nums font-bold ${
                isExpressive ? 'expressive-morph-idle h-12 w-12 text-lg' : 'h-10 w-10 text-sm'
              }`}
              style={{
                backgroundColor: isClassic
                  ? palette.surfaceSubtle
                  : isHolo
                    ? effectiveDark
                      ? 'rgba(51,181,229,0.16)'
                      : 'rgba(0,153,204,0.12)'
                    : isMd1
                      ? palette.accent
                      : isEnergy
                        ? effectiveDark
                          ? 'rgba(138,180,248,0.16)'
                          : 'rgba(26,115,232,0.12)'
                        : palette.accentSoft,
                color: isClassic
                  ? palette.text
                  : isHolo
                    ? effectiveDark
                      ? '#33B5E5'
                      : '#006E94'
                    : isMd1
                      ? '#FFFFFF'
                      : isEnergy
                        ? effectiveDark
                          ? '#8AB4F8'
                          : '#0B57D0'
                        : palette.onAccentSoft,
                borderRadius: isExpressive
                  ? undefined
                  : isClassic
                    ? '2px'
                    : isHolo
                      ? '2px'
                      : isMd3
                        ? '14px'
                        : '9999px',
                border: isClassic ? `1px solid ${classicBtnBorder}` : 'none',
              }}
              aria-label={w.completedCountAria}
            >
              {sharedState.checkedIds.length}/{SAMPLE_ITEM_IDS.length}
            </div>
          </div>

          <div
            className="flex flex-col divide-y"
            style={{ borderColor: palette.divider }}
          >
            {SAMPLE_ITEM_IDS.map((itemId) => {
              const item = w.items[itemId];
              const checked = sharedState.checkedIds.includes(itemId);
              return (
                <button
                  key={itemId}
                  type="button"
                  onClick={() => toggleItem(itemId)}
                  className="flex cursor-pointer items-center justify-between gap-3 py-2.5 text-left transition-opacity hover:opacity-85"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="flex h-4.5 w-4.5 shrink-0 items-center justify-center transition-all"
                      style={{
                        borderRadius: isClassic || isHolo || isMd1 ? '2px' : isExpressive ? '6px' : '5px',
                        backgroundColor: checked ? palette.primary : 'transparent',
                        border: checked
                          ? `1.5px solid ${palette.primary}`
                          : `1.5px solid ${isClassic ? classicBtnBorder : palette.textMuted}`,
                        color: palette.onPrimary,
                      }}
                    >
                      {checked && <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />}
                    </span>
                    <span
                      className={`truncate text-xs ${checked ? 'line-through opacity-60' : ''}`}
                      style={{ color: palette.text }}
                    >
                      {item.title}
                    </span>
                  </div>
                  <span
                    className="shrink-0 text-[11px] tabular-nums"
                    style={{ color: palette.textMuted }}
                  >
                    {item.meta}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 5. Switch + Slider Controls Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-medium" style={{ color: palette.text }}>
              {w.switchLabel}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={sharedState.notificationsOn}
              aria-label={w.switchAria}
              onClick={() => onUpdateState({ notificationsOn: !sharedState.notificationsOn })}
              className="relative flex cursor-pointer items-center transition-colors shrink-0"
              style={{
                width: isClassic ? '52px' : isHolo ? '58px' : isMd3 || isExpressive ? '50px' : '42px',
                height: isClassic ? '22px' : isHolo ? '24px' : isMd3 || isExpressive ? '28px' : '22px',
                borderRadius: isClassic ? '2px' : isHolo ? '1px' : '9999px',
                backgroundColor: isHolo
                  ? effectiveDark
                    ? '#262B30'
                    : '#E0E0E0'
                  : isClassic
                    ? sharedState.notificationsOn
                      ? palette.accentSoft
                      : palette.surfaceSubtle
                    : sharedState.notificationsOn
                      ? isMd1
                        ? 'rgba(255,64,129,0.4)'
                        : palette.primary
                      : palette.divider,
                border: isClassic
                  ? `1px solid ${classicBtnBorder}`
                  : isHolo
                    ? effectiveDark
                      ? '1px solid #444B52'
                      : '1px solid #B8B8B8'
                    : isMd3 || isExpressive
                      ? `1.5px solid ${sharedState.notificationsOn ? palette.primary : palette.textMuted}`
                      : 'none',
                transitionDuration: era.motionDuration,
              }}
            >
              {isHolo ? (
                <span
                  className="flex h-full w-1/2 items-center justify-center text-[10px] font-bold tracking-wider transition-transform"
                  style={{
                    backgroundColor: sharedState.notificationsOn
                      ? effectiveDark
                        ? '#33B5E5'
                        : '#0099CC'
                      : effectiveDark
                        ? '#4A5157'
                        : '#BDBDBD',
                    color: sharedState.notificationsOn
                      ? effectiveDark
                        ? '#08151A'
                        : '#FFFFFF'
                      : effectiveDark
                        ? '#D1D5DB'
                        : '#222222',
                    transform: sharedState.notificationsOn ? 'translateX(100%)' : 'translateX(0)',
                    transitionDuration: '160ms',
                  }}
                >
                  {sharedState.notificationsOn ? 'ON' : 'OFF'}
                </span>
              ) : isClassic ? (
                <span
                  className="w-full text-center text-[10px] font-bold"
                  style={{ color: sharedState.notificationsOn ? classicLink : palette.textMuted }}
                >
                  {sharedState.notificationsOn ? w.classicOn : w.classicOff}
                </span>
              ) : (
                <span
                  className="rounded-full transition-transform"
                  style={{
                    width: isMd3 || isExpressive ? (sharedState.notificationsOn ? '20px' : '14px') : '18px',
                    height: isMd3 || isExpressive ? (sharedState.notificationsOn ? '20px' : '14px') : '18px',
                    backgroundColor: isMd1
                      ? sharedState.notificationsOn
                        ? '#FF4081'
                        : effectiveDark
                          ? '#BDBDBD'
                          : '#FFFFFF'
                      : sharedState.notificationsOn
                        ? palette.onPrimary
                        : effectiveDark
                          ? '#CBD5E1'
                          : '#FFFFFF',
                    boxShadow: isMd1 || isMd2 ? '0 1px 3px rgba(0,0,0,0.3)' : 'none',
                    transform: isMd3 || isExpressive
                      ? sharedState.notificationsOn
                        ? 'translateX(24px)'
                        : 'translateX(5px)'
                      : sharedState.notificationsOn
                        ? 'translateX(21px)'
                        : 'translateX(2px)',
                    transitionDuration: era.motionDuration,
                    transitionTimingFunction: era.motionCurve,
                  }}
                />
              )}
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="shrink-0 text-xs font-medium" style={{ color: palette.text }}>
              {w.sliderLabel}
            </span>
            <div className="relative flex flex-1 items-center">
              <div
                className="h-1.5 w-full overflow-hidden"
                style={{
                  borderRadius: isClassic || isHolo ? '0px' : '9999px',
                  backgroundColor: isHolo
                    ? effectiveDark
                      ? '#30363C'
                      : '#CCCCCC'
                    : palette.divider,
                  height: isExpressive ? '10px' : isMd3 ? '8px' : isHolo ? '2px' : '4px',
                }}
              >
                <div
                  className="h-full transition-all"
                  style={{
                    width: `${sharedState.sliderValue}%`,
                    backgroundColor: isMd1 ? palette.accent : palette.primary,
                    transitionDuration: '80ms',
                  }}
                />
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={sharedState.sliderValue}
                onChange={(e) => onUpdateState({ sliderValue: Number(e.target.value) })}
                aria-label={w.sliderAria}
                className="era-slider absolute inset-0 h-full w-full opacity-0"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -translate-x-1/2 transition-all"
                style={{
                  left: `${sharedState.sliderValue}%`,
                  width: isExpressive ? '6px' : isClassic ? '10px' : '16px',
                  height: isExpressive ? '22px' : isClassic ? '16px' : '16px',
                  borderRadius: isExpressive ? '9999px' : isClassic || isHolo ? '1px' : '9999px',
                  backgroundColor: isClassic
                    ? effectiveDark
                      ? '#3A414E'
                      : '#E0E0E0'
                    : isMd1
                      ? palette.accent
                      : palette.primary,
                  border: isClassic
                    ? `1px solid ${classicBtnBorder}`
                    : isHolo
                      ? effectiveDark
                        ? '2px solid rgba(51,181,229,0.55)'
                        : '2px solid rgba(0,153,204,0.5)'
                      : 'none',
                  boxShadow: isMd1 ? '0 1px 4px rgba(0,0,0,0.35)' : 'none',
                }}
              />
            </div>
            <span
              className="w-8 shrink-0 text-right text-xs tabular-nums"
              style={{ fontFamily: 'var(--font-mono)', color: palette.textMuted }}
            >
              {sharedState.sliderValue}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Navigation Bar + Floating Action Button */}
      <div
        className="relative flex items-center justify-between px-4 sm:px-6"
        style={{
          height: isClassic ? '38px' : '60px',
          backgroundColor: isHolo
            ? effectiveDark
              ? '#000000'
              : '#EAEAEA'
            : isEnergy
              ? effectiveDark
                ? '#111621'
                : '#F0F4FA'
              : palette.surfaceElevated,
          borderTop: isClassic
            ? `1px solid ${palette.divider}`
            : isHolo
              ? effectiveDark
                ? '1px solid #22262A'
                : '1px solid #CCCCCC'
              : isMd2
                ? `1px solid ${md2Border}`
                : isEnergy
                  ? effectiveDark
                    ? '1px solid rgba(255,255,255,0.06)'
                    : '1px solid #E2E8F0'
                  : 'none',
        }}
      >
        <div className="flex flex-1 items-center justify-around sm:justify-start sm:gap-8">
          {[
            { icon: Home, label: w.bottomNav[0] },
            { icon: Compass, label: w.bottomNav[1] },
            { icon: Mail, label: w.bottomNav[2] },
            { icon: User, label: w.bottomNav[3] },
          ].map(({ icon: Icon, label }, idx) => {
            const active = idx === sharedState.selectedTab % 4;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => onUpdateState({ selectedTab: idx % 3 })}
                className="flex cursor-pointer flex-col items-center justify-center gap-0.5 transition-opacity hover:opacity-90"
                style={{
                  color: active
                    ? isClassic
                      ? classicLink
                      : isHolo
                        ? effectiveDark
                          ? '#33B5E5'
                          : '#0099CC'
                        : palette.primary
                    : palette.textMuted,
                }}
              >
                <span
                  className="flex items-center justify-center transition-all"
                  style={{
                    padding: isMd3 || isExpressive ? '2px 14px' : '0px',
                    borderRadius: '9999px',
                    backgroundColor:
                      active && (isMd3 || isExpressive) ? palette.accentSoft : 'transparent',
                  }}
                >
                  <Icon className={isClassic ? 'hidden' : 'h-4 w-4'} aria-hidden="true" />
                </span>
                <span
                  className={`text-[11px] font-medium ${isClassic && active ? 'underline font-bold' : ''}`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Floating Action Button */}
        {!isClassic && (
          <RippleButton
            type="button"
            enabled={era.hasRipple}
            onClick={handlePrimaryAction}
            aria-label={w.fabAria}
            className={`flex shrink-0 items-center justify-center transition-all ${
              isExpressive ? 'expressive-morph-idle -mt-7 h-13 w-13' : isMd1 ? '-mt-9 h-13 w-13' : isMd2 ? 'h-10 px-4 gap-1.5' : 'h-11 w-11'
            }`}
            style={{
              backgroundColor: isMd1
                ? palette.accent
                : isMd2
                  ? palette.surface
                  : isMd3
                    ? palette.accentSoft
                    : isEnergy
                      ? effectiveDark
                        ? '#1E2738'
                        : '#FFFFFF'
                      : palette.primary,
              color: isMd1
                ? '#FFFFFF'
                : isMd2
                  ? palette.primary
                  : isMd3
                    ? palette.onAccentSoft
                    : isEnergy
                      ? effectiveDark
                        ? '#8AB4F8'
                        : '#1A73E8'
                      : palette.onPrimary,
              borderRadius: isExpressive ? undefined : era.radiusFab,
              border: isEnergy
                ? effectiveDark
                  ? '1px solid rgba(138,180,248,0.35)'
                  : '1px solid #C5D5F0'
                : isMd2
                  ? `1px solid ${md2Border}`
                  : 'none',
              boxShadow: isHolo
                ? effectiveDark
                  ? era.elevationFab
                  : '0 2px 6px rgba(0,153,204,0.22)'
                : isEnergy
                  ? effectiveDark
                    ? era.elevationFab
                    : '0 4px 14px rgba(26,115,232,0.18)'
                  : era.elevationFab,
            }}
          >
            <Plus className="h-5 w-5" aria-hidden="true" />
            {isMd2 && <span className="text-xs font-semibold">{w.md2FabLabel}</span>}
          </RippleButton>
        )}
      </div>

      {/* Inline Toast / Snackbar */}
      {toast && (
        <div
          role="status"
          className="pointer-events-none absolute bottom-16 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap px-4 py-2 text-xs font-medium shadow-lg"
          style={{
            backgroundColor: isClassic
              ? effectiveDark
                ? '#3B3420'
                : '#FFF3C4'
              : effectiveDark
                ? '#E5E7EB'
                : '#202124',
            color: isClassic
              ? effectiveDark
                ? '#FDE68A'
                : '#222222'
              : effectiveDark
                ? '#111827'
                : '#FFFFFF',
            borderRadius: isClassic ? '2px' : isHolo ? '2px' : isMd3 || isExpressive ? '14px' : '6px',
            border: isClassic
              ? effectiveDark
                ? '1px solid #786327'
                : '1px solid #C6A74A'
              : 'none',
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
