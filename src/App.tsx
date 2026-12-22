/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  DynamicSeedId,
  ERA_MAP,
  EnergyState,
  EraId,
  ViewMode,
  getResolvedPalette,
} from './data/eras';
import { usePersistentState } from './hooks/usePersistentState';
import { TopBar } from './components/TopBar';
import { ThemeLabView } from './components/ThemeLabView';
import { CompareView } from './components/CompareView';
import { TimelineView } from './components/TimelineView';
import { SpecMatrixView } from './components/SpecMatrixView';
import { ExportModal } from './components/ExportModal';
import { SharedWidgetState } from './components/EraWidgetShowcase';
import { ThemeMode, ThemeToggleButton } from './components/ThemeToggleButton';

const INITIAL_WIDGET_STATE: SharedWidgetState = {
  query: '',
  notificationsOn: true,
  sliderValue: 64,
  selectedTab: 0,
  checkedIds: ['tokens'],
  bookmarked: false,
  fabCount: 0,
};

const MOBILE_NAV: { id: ViewMode; label: string }[] = [
  { id: 'lab', label: '实验室' },
  { id: 'compare', label: '对比器' },
  { id: 'timeline', label: '时间轴' },
  { id: 'spec', label: '规范表' },
];

export default function App() {
  const [activeView, setActiveView] = usePersistentState<ViewMode>('gui_archive_view', 'lab');
  const [selectedEraId, setSelectedEraId] = usePersistentState<EraId>('gui_archive_era', 'md3');
  const [leftEraId, setLeftEraId] = usePersistentState<EraId>('gui_archive_left', 'md1');
  const [rightEraId, setRightEraId] = usePersistentState<EraId>('gui_archive_right', 'energy');
  const [seedColor, setSeedColor] = usePersistentState<DynamicSeedId>('gui_archive_seed', 'ocean');
  const [themeMode, setThemeMode] = usePersistentState<ThemeMode>('gui_archive_theme', 'system');

  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => setSystemPrefersDark(e.matches);
    setSystemPrefersDark(media.matches);
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  const resolvedDark = themeMode === 'system' ? systemPrefersDark : themeMode === 'dark';

  useEffect(() => {
    document.documentElement.classList.toggle('dark', resolvedDark);
  }, [resolvedDark]);

  const [energyState, setEnergyState] = useState<EnergyState>('listening');
  const [sharedState, setSharedState] = useState<SharedWidgetState>(INITIAL_WIDGET_STATE);
  const [exportOpen, setExportOpen] = useState(false);
  const [exportEraId, setExportEraId] = useState<EraId>(selectedEraId);

  const activeEra = ERA_MAP[selectedEraId] ?? ERA_MAP.md3;
  const activePalette = getResolvedPalette(activeEra, seedColor, resolvedDark);

  const isLabMode = activeView === 'lab';

  const pageBackground = resolvedDark
    ? isLabMode
      ? activePalette.pageBg
      : '#0B0E14'
    : isLabMode
      ? activePalette.pageBg
      : '#FAF9F7';

  const pageInk = resolvedDark ? '#F1F5F9' : '#1C1917';
  const pageBorder = resolvedDark ? 'rgba(255,255,255,0.1)' : '#E7E5E4';
  const accentColor = isLabMode
    ? activePalette.primary
    : resolvedDark
      ? '#93C5FD'
      : '#1C1917';
  const accentInk = isLabMode
    ? activePalette.onPrimary
    : resolvedDark
      ? '#0F172A'
      : '#FFFFFF';

  const handleUpdateWidgetState = (patch: Partial<SharedWidgetState>) => {
    setSharedState((prev) => ({ ...prev, ...patch }));
  };

  const handleChangeView = (view: ViewMode) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenInLab = (id: EraId) => {
    setSelectedEraId(id);
    setActiveView('lab');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSendToCompare = (id: EraId) => {
    setLeftEraId(id);
    setRightEraId(id === 'energy' ? 'md1' : 'energy');
    setActiveView('compare');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleComparePair = (left: EraId, right: EraId) => {
    setLeftEraId(left);
    setRightEraId(right);
    setActiveView('compare');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenExport = (id?: EraId) => {
    setExportEraId(id ?? selectedEraId);
    setExportOpen(true);
  };

  return (
    <div
      className="flex min-h-screen flex-col transition-colors duration-300"
      style={{
        backgroundColor: pageBackground,
        color: pageInk,
      }}
    >
      <TopBar
        activeView={activeView}
        onChangeView={handleChangeView}
        onOpenExport={() => handleOpenExport(selectedEraId)}
        darkSurface={resolvedDark}
        accentColor={accentColor}
        accentInk={accentInk}
      />

      {/* Compact Mobile View Switcher */}
      <nav
        aria-label="移动端视图切换"
        className="flex md:hidden items-center justify-around border-b px-2 py-2"
        style={{
          backgroundColor: resolvedDark ? '#0E1219' : '#FFFFFF',
          borderColor: pageBorder,
        }}
      >
        {MOBILE_NAV.map((item) => {
          const active = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleChangeView(item.id)}
              className="cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: active ? accentColor : 'transparent',
                color: active
                  ? accentInk
                  : resolvedDark
                    ? 'rgba(243,244,246,0.72)'
                    : '#57534E',
              }}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      <main className="flex-1">
        {activeView === 'lab' && (
          <ThemeLabView
            era={activeEra}
            seedColor={seedColor}
            energyState={energyState}
            sharedState={sharedState}
            shellDark={resolvedDark}
            onSelectEra={setSelectedEraId}
            onSelectSeed={setSeedColor}
            onChangeEnergyState={setEnergyState}
            onUpdateState={handleUpdateWidgetState}
            onSendToCompare={handleSendToCompare}
          />
        )}

        {activeView === 'compare' && (
          <CompareView
            leftEraId={leftEraId}
            rightEraId={rightEraId}
            seedColor={seedColor}
            energyState={energyState}
            sharedState={sharedState}
            darkMode={resolvedDark}
            onChangeLeftEra={setLeftEraId}
            onChangeRightEra={setRightEraId}
            onChangeEnergyState={setEnergyState}
            onUpdateState={handleUpdateWidgetState}
          />
        )}

        {activeView === 'timeline' && (
          <TimelineView
            seedColor={seedColor}
            energyState={energyState}
            sharedState={sharedState}
            darkMode={resolvedDark}
            onUpdateState={handleUpdateWidgetState}
            onOpenInLab={handleOpenInLab}
            onComparePair={handleComparePair}
          />
        )}

        {activeView === 'spec' && (
          <SpecMatrixView
            seedColor={seedColor}
            darkMode={resolvedDark}
            onSelectExportEra={handleOpenExport}
            onOpenInLab={handleOpenInLab}
          />
        )}
      </main>

      <footer
        className="mt-12 border-t pt-6 pb-20 sm:pb-8 text-xs"
        style={{
          borderColor: pageBorder,
          color: resolvedDark ? 'rgba(243,244,246,0.62)' : '#78716C',
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>Google UI Archive · 1998—2026 设计语言交互档案馆</span>
          <div className="flex items-center gap-5 sm:pr-32">
            <button
              type="button"
              onClick={() => handleChangeView('timeline')}
              className="cursor-pointer hover:underline"
            >
              浏览时间轴
            </button>
            <button
              type="button"
              onClick={() => handleChangeView('spec')}
              className="cursor-pointer hover:underline"
            >
              GitHub Pages 部署说明
            </button>
          </div>
        </div>
      </footer>

      <ThemeToggleButton
        mode={themeMode}
        onChangeMode={setThemeMode}
        resolvedDark={resolvedDark}
      />

      <ExportModal
        open={exportOpen}
        eraId={exportEraId}
        seedColor={seedColor}
        darkMode={resolvedDark}
        onChangeEra={setExportEraId}
        onClose={() => setExportOpen(false)}
      />
    </div>
  );
}
