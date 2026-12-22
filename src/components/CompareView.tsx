import React, { useRef, useState } from 'react';
import { ArrowLeftRight, Columns2, SlidersHorizontal } from 'lucide-react';
import {
  DynamicSeedId,
  ERAS,
  ERA_MAP,
  EnergyState,
  EraId,
} from '../data/eras';
import { EraWidgetShowcase, SharedWidgetState } from './EraWidgetShowcase';

interface CompareViewProps {
  leftEraId: EraId;
  rightEraId: EraId;
  seedColor: DynamicSeedId;
  energyState: EnergyState;
  sharedState: SharedWidgetState;
  darkMode: boolean;
  onChangeLeftEra: (id: EraId) => void;
  onChangeRightEra: (id: EraId) => void;
  onChangeEnergyState: (state: EnergyState) => void;
  onUpdateState: (patch: Partial<SharedWidgetState>) => void;
}

export function CompareView({
  leftEraId,
  rightEraId,
  seedColor,
  energyState,
  sharedState,
  darkMode,
  onChangeLeftEra,
  onChangeRightEra,
  onChangeEnergyState,
  onUpdateState,
}: CompareViewProps) {
  const [compareMode, setCompareMode] = useState<'split' | 'curtain'>('split');
  const [curtainPct, setCurtainPct] = useState(50);
  const draggingRef = useRef(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const leftEra = ERA_MAP[leftEraId];
  const rightEra = ERA_MAP[rightEraId];

  const handleSwap = () => {
    onChangeLeftEra(rightEraId);
    onChangeRightEra(leftEraId);
  };

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setCurtainPct(Math.max(8, Math.min(92, Math.round(pct))));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const diffRows = [
    { label: '核心隐喻', left: leftEra.metaphor, right: rightEra.metaphor },
    { label: '年代跨度', left: leftEra.years, right: rightEra.years },
    { label: '圆角体系', left: leftEra.radiusLabel, right: rightEra.radiusLabel },
    { label: '层级与阴影', left: leftEra.elevationLabel, right: rightEra.elevationLabel },
    { label: '动效曲线', left: leftEra.motionLabel, right: rightEra.motionLabel },
    { label: '字体特征', left: leftEra.fontLabel, right: rightEra.fontLabel },
    { label: '图标风格', left: leftEra.iconStyleLabel, right: rightEra.iconStyleLabel },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header & Controls */}
      <div className="flex flex-col gap-6 border-b border-slate-200 pb-6 dark:border-slate-800 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400" style={{ fontFamily: 'var(--font-mono)' }}>
            Side-by-Side Comparator · 状态实时联动
          </p>
          <h1
            className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            双风格分屏对比器
          </h1>
          <p className="mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-400">
            在任一侧输入文字、切换标签页、拨动开关或拖动滑块，另一侧会即时同步响应，直观放大两代设计语言的差异。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 rounded-full bg-slate-100 p-1 dark:bg-slate-800/80">
          <button
            type="button"
            onClick={() => setCompareMode('split')}
            className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              compareMode === 'split'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>并排双栏</span>
          </button>
          <button
            type="button"
            onClick={() => setCompareMode('curtain')}
            className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              compareMode === 'curtain'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>拖动卷帘</span>
          </button>
        </div>
      </div>

      {/* Independent Era Selectors */}
      <div className="mt-6 grid grid-cols-1 items-center gap-3 md:grid-cols-[1fr_auto_1fr]">
        <label className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900">
          <span className="shrink-0 text-xs font-medium text-slate-500 dark:text-slate-400">左侧时代</span>
          <select
            value={leftEraId}
            onChange={(e) => onChangeLeftEra(e.target.value as EraId)}
            className="w-full cursor-pointer bg-transparent text-right text-sm font-semibold text-slate-900 outline-none dark:text-slate-100"
          >
            {ERAS.map((item) => (
              <option key={item.id} value={item.id} className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                {item.name} ({item.years})
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={handleSwap}
          aria-label="交换左右两侧时代"
          className="mx-auto inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
        </button>

        <label className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900">
          <span className="shrink-0 text-xs font-medium text-slate-500 dark:text-slate-400">右侧时代</span>
          <select
            value={rightEraId}
            onChange={(e) => onChangeRightEra(e.target.value as EraId)}
            className="w-full cursor-pointer bg-transparent text-right text-sm font-semibold text-slate-900 outline-none dark:text-slate-100"
          >
            {ERAS.map((item) => (
              <option key={item.id} value={item.id} className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                {item.name} ({item.years})
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Comparison Stage */}
      {compareMode === 'split' ? (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-stretch">
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-slate-900 dark:text-slate-100">{leftEra.name}</span>
              <span className="tabular-nums" style={{ fontFamily: 'var(--font-mono)' }}>
                {leftEra.years}
              </span>
            </div>
            <EraWidgetShowcase
              era={leftEra}
              seedColor={seedColor}
              energyState={energyState}
              onChangeEnergyState={onChangeEnergyState}
              sharedState={sharedState}
              onUpdateState={onUpdateState}
              darkMode={darkMode}
              compact
            />
          </div>

          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-slate-900 dark:text-slate-100">{rightEra.name}</span>
              <span className="tabular-nums" style={{ fontFamily: 'var(--font-mono)' }}>
                {rightEra.years}
              </span>
            </div>
            <EraWidgetShowcase
              era={rightEra}
              seedColor={seedColor}
              energyState={energyState}
              onChangeEnergyState={onChangeEnergyState}
              sharedState={sharedState}
              onUpdateState={onUpdateState}
              darkMode={darkMode}
              compact
            />
          </div>
        </div>
      ) : (
        <div className="mt-6 flex flex-col gap-3">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>
              左侧：<strong className="text-slate-900 dark:text-slate-100">{leftEra.name}</strong> ({curtainPct}%)
            </span>
            <span>
              右侧：<strong className="text-slate-900 dark:text-slate-100">{rightEra.name}</strong> ({100 - curtainPct}%)
            </span>
          </div>

          <div
            ref={containerRef}
            className="relative mx-auto w-full max-w-4xl select-none overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Base Right Layer */}
            <div className="w-full">
              <EraWidgetShowcase
                era={rightEra}
                seedColor={seedColor}
                energyState={energyState}
                onChangeEnergyState={onChangeEnergyState}
                sharedState={sharedState}
                onUpdateState={onUpdateState}
                darkMode={darkMode}
                compact
              />
            </div>

            {/* Clipped Left Overlay Layer */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - curtainPct}% 0 0)` }}
            >
              <EraWidgetShowcase
                era={leftEra}
                seedColor={seedColor}
                energyState={energyState}
                onChangeEnergyState={onChangeEnergyState}
                sharedState={sharedState}
                onUpdateState={onUpdateState}
                darkMode={darkMode}
                compact
              />
            </div>

            {/* Draggable Curtain Handle */}
            <button
              type="button"
              role="slider"
              aria-label="拖动分割线对比左右风格"
              aria-valuemin={8}
              aria-valuemax={92}
              aria-valuenow={curtainPct}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') setCurtainPct((v) => Math.max(8, v - 3));
                if (e.key === 'ArrowRight') setCurtainPct((v) => Math.min(92, v + 3));
              }}
              className="absolute inset-y-0 z-20 flex w-6 -translate-x-1/2 cursor-ew-resize items-center justify-center focus-visible:outline-2"
              style={{ left: `${curtainPct}%` }}
            >
              <span className="absolute inset-y-0 w-0.5 bg-slate-900/80 shadow dark:bg-white/80" aria-hidden="true" />
              <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-900 shadow-md dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100">
                <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Difference Breakdown Table */}
      <section className="mt-12 border-t border-slate-200 pt-8 dark:border-slate-800">
        <h2
          className="text-xl font-semibold text-slate-900 dark:text-slate-100"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          核心参数差异对照
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <th className="py-3 pr-4 font-medium">维度</th>
                <th className="py-3 px-4 font-semibold text-slate-900 dark:text-slate-100">{leftEra.name}</th>
                <th className="py-3 pl-4 font-semibold text-slate-900 dark:text-slate-100">{rightEra.name}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {diffRows.map((row) => (
                <tr key={row.label}>
                  <td className="py-3.5 pr-4 text-xs font-medium text-slate-500 whitespace-nowrap dark:text-slate-400">
                    {row.label}
                  </td>
                  <td className="py-3.5 px-4 text-slate-800 tabular-nums dark:text-slate-200">{row.left}</td>
                  <td className="py-3.5 pl-4 text-slate-800 tabular-nums dark:text-slate-200">{row.right}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
