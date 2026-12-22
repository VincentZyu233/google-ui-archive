import { DynamicSeedId, EnergyState, EraId } from '../data/eras';

/**
 * Supported locale identifiers.
 * To add a new language:
 * 1. Add its code to `Locale`.
 * 2. Append metadata to `SUPPORTED_LOCALES`.
 * 3. Create `src/i18n/locales/<code>.ts` matching `TranslationMessages`.
 * 4. Register it inside `LOCALE_MESSAGES` in `src/i18n/index.tsx`.
 */
export type Locale = 'zh-CN' | 'zh-TW' | 'en-US';

export interface LocaleMeta {
  code: Locale;
  /** Native display name shown in the language menu. */
  label: string;
  /** Compact label shown on the floating trigger button. */
  shortLabel: string;
  /** Value synced to `<html lang="...">`. */
  htmlLang: string;
  /** BCP-47 prefixes used during browser locale auto-detection. */
  matchPrefixes: string[];
}

export const SUPPORTED_LOCALES: LocaleMeta[] = [
  {
    code: 'zh-CN',
    label: '简体中文',
    shortLabel: '简',
    htmlLang: 'zh-CN',
    matchPrefixes: ['zh-cn', 'zh-sg', 'zh-hans'],
  },
  {
    code: 'zh-TW',
    label: '繁體中文',
    shortLabel: '繁',
    htmlLang: 'zh-TW',
    matchPrefixes: ['zh-tw', 'zh-hk', 'zh-mo', 'zh-hant'],
  },
  {
    code: 'en-US',
    label: 'English',
    shortLabel: 'EN',
    htmlLang: 'en-US',
    matchPrefixes: ['en'],
  },
];

export const DEFAULT_LOCALE: Locale = 'zh-CN';

export interface EraLocalizedContent {
  name: string;
  shortName: string;
  englishName: string;
  metaphor: string;
  tagline: string;
  history: string;
  principles: { title: string; detail: string }[];
  fontLabel: string;
  radiusLabel: string;
  elevationLabel: string;
  motionLabel: string;
  iconStyleLabel: string;
  keyMilestone: string;
  signatureComponents: string[];
}

export interface TranslationMessages {
  meta: {
    title: string;
    description: string;
  };
  common: {
    brand: string;
    close: string;
    export: string;
    exportToken: string;
  };
  nav: {
    ariaLabel: string;
    mobileAriaLabel: string;
    lab: string;
    compare: string;
    timeline: string;
    spec: string;
    mobileLab: string;
    mobileCompare: string;
    mobileTimeline: string;
    mobileSpec: string;
  };
  footer: {
    tagline: string;
    timelineLink: string;
    pagesLink: string;
  };
  theme: {
    menuLabel: string;
    triggerAria: string;
    system: string;
    light: string;
    dark: string;
  };
  language: {
    menuLabel: string;
    triggerAria: string;
  };
  seeds: Record<DynamicSeedId, string>;
  energy: Record<EnergyState, { label: string; desc: string }>;
  lab: {
    tablistAria: string;
    prevEraAria: string;
    nextEraAria: string;
    dynamicSeedTitle: string;
    energyTitle: string;
    morphTitle: string;
    morphDesc: string;
    swatchesTitle: string;
    compareAction: string;
    sandboxHeader: string;
    specRadius: string;
    specElevation: string;
    specIcons: string;
  };
  compare: {
    kicker: string;
    title: string;
    description: string;
    modeSplit: string;
    modeCurtain: string;
    leftLabel: string;
    rightLabel: string;
    swapAria: string;
    curtainLeft: string;
    curtainRight: string;
    curtainHandleAria: string;
    diffTitle: string;
    diffDimension: string;
    rows: {
      metaphor: string;
      years: string;
      radius: string;
      elevation: string;
      motion: string;
      font: string;
      icons: string;
    };
  };
  timeline: {
    kicker: string;
    title: string;
    description: string;
    jumpAria: string;
    metaMetaphor: string;
    metaMilestone: string;
    metaRadius: string;
    metaMotion: string;
    paletteLabel: string;
    openLab: string;
    compareWith: string;
    figPrefix: string;
  };
  spec: {
    kicker: string;
    title: string;
    description: string;
    colEra: string;
    colYears: string;
    colMetaphor: string;
    colPalette: string;
    colRadius: string;
    colElevation: string;
    colMotion: string;
    colAction: string;
    deployTitle: string;
    deployDocs: string;
    deploySteps: {
      step1Title: string;
      step1Body: string;
      step2Title: string;
      step2Body: string;
      step3Title: string;
      step3Body: string;
    };
  };
  exportModal: {
    title: string;
    closeAria: string;
    selectEraAria: string;
    formatCss: string;
    formatJson: string;
    copied: string;
    copy: string;
    modeLight: string;
    modeDark: string;
    tokenNote: string;
  };
  widget: {
    holoDarkLabel: string;
    holoLightLabel: string;
    workspaceTitle: string;
    energyTitle: string;
    toggleNotifAria: string;
    searchClassicPlaceholder: string;
    searchEnergyPlaceholder: string;
    searchDefaultPlaceholder: string;
    searchInputAria: string;
    thinkingAria: string;
    toggleListeningAria: string;
    classicSearchBtn: string;
    classicLuckyBtn: string;
    classicAdvancedLink: string;
    classicLuckyToast: string;
    primaryBtnClassicOrHolo: string;
    primaryBtnEnergy: string;
    primaryBtnDefault: string;
    secondaryBtnSaved: string;
    secondaryBtnDefault: string;
    learnMore: string;
    learnMoreToast: string;
    primaryToast: string;
    energyIdleToast: string;
    energyThinkingToast: string;
    contentTabsAria: string;
    tabs: [string, string, string];
    classicCardTitle: string;
    energyCardTitle: string;
    defaultCardTitle: string;
    completedCountAria: string;
    items: {
      tokens: { title: string; meta: string };
      motion: { title: string; meta: string };
      layout: { title: string; meta: string };
    };
    switchLabel: string;
    switchAria: string;
    classicOn: string;
    classicOff: string;
    sliderLabel: string;
    sliderAria: string;
    bottomNav: [string, string, string, string];
    fabAria: string;
    md2FabLabel: string;
  };
  eras: Record<EraId, EraLocalizedContent>;
}
