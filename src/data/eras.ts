export type EraId =
  | 'classic'
  | 'holo'
  | 'md1'
  | 'md2'
  | 'md3'
  | 'expressive'
  | 'energy';

export type DynamicSeedId = 'ocean' | 'sage' | 'terracotta' | 'violet';

export type EnergyState = 'idle' | 'listening' | 'thinking';

export type ViewMode = 'lab' | 'compare' | 'timeline' | 'spec';

export interface DynamicSeedPalette {
  id: DynamicSeedId;
  label: string;
  swatch: string;
  primary: string;
  onPrimary: string;
  primaryContainer: string;
  onPrimaryContainer: string;
  secondaryContainer: string;
  onSecondaryContainer: string;
  tertiaryContainer: string;
  onTertiaryContainer: string;
  surface: string;
  surfaceVariant: string;
  surfaceContainer: string;
  surfaceContainerHigh: string;
  outline: string;
  outlineVariant: string;
  text: string;
  textMuted: string;
}

export const DYNAMIC_SEEDS: Record<DynamicSeedId, DynamicSeedPalette> = {
  ocean: {
    id: 'ocean',
    label: '蔚蓝海域',
    swatch: '#0B57D0',
    primary: '#0B57D0',
    onPrimary: '#FFFFFF',
    primaryContainer: '#D3E3FD',
    onPrimaryContainer: '#041E49',
    secondaryContainer: '#C2E7FF',
    onSecondaryContainer: '#001D35',
    tertiaryContainer: '#C4EED0',
    onTertiaryContainer: '#072711',
    surface: '#F8FAFD',
    surfaceVariant: '#E1E3E1',
    surfaceContainer: '#EFF3F8',
    surfaceContainerHigh: '#E4EAF2',
    outline: '#747775',
    outlineVariant: '#C4C7C5',
    text: '#1F1F1F',
    textMuted: '#444746',
  },
  sage: {
    id: 'sage',
    label: '鼠尾草绿',
    swatch: '#386A20',
    primary: '#386A20',
    onPrimary: '#FFFFFF',
    primaryContainer: '#B7F397',
    onPrimaryContainer: '#0A2000',
    secondaryContainer: '#D9E7CB',
    onSecondaryContainer: '#131F0D',
    tertiaryContainer: '#BCECEB',
    onTertiaryContainer: '#002020',
    surface: '#F7FAF2',
    surfaceVariant: '#E0E4D6',
    surfaceContainer: '#ECEFE6',
    surfaceContainerHigh: '#E2E7DA',
    outline: '#73796B',
    outlineVariant: '#C3C8BA',
    text: '#1A1C18',
    textMuted: '#43483E',
  },
  terracotta: {
    id: 'terracotta',
    label: '暮霞陶土',
    swatch: '#9A4522',
    primary: '#9A4522',
    onPrimary: '#FFFFFF',
    primaryContainer: '#FFDBCE',
    onPrimaryContainer: '#370E00',
    secondaryContainer: '#F5DDD4',
    onSecondaryContainer: '#2B160E',
    tertiaryContainer: '#F2E2B1',
    onTertiaryContainer: '#221B00',
    surface: '#FCF8F6',
    surfaceVariant: '#EDE0DA',
    surfaceContainer: '#F4ECE8',
    surfaceContainerHigh: '#ECE1DC',
    outline: '#85736C',
    outlineVariant: '#D8C2B9',
    text: '#201A18',
    textMuted: '#53433D',
  },
  violet: {
    id: 'violet',
    label: '深空紫罗兰',
    swatch: '#6750A4',
    primary: '#6750A4',
    onPrimary: '#FFFFFF',
    primaryContainer: '#EADDFF',
    onPrimaryContainer: '#21005D',
    secondaryContainer: '#E8DEF8',
    onSecondaryContainer: '#1D192B',
    tertiaryContainer: '#FFD8E4',
    onTertiaryContainer: '#31111D',
    surface: '#FEF7FF',
    surfaceVariant: '#E7E0EC',
    surfaceContainer: '#F3EDF7',
    surfaceContainerHigh: '#ECE6F0',
    outline: '#79747E',
    outlineVariant: '#CAC4D0',
    text: '#1D1B20',
    textMuted: '#49454F',
  },
};

export interface EraPalette {
  pageBg: string;
  pageInk: string;
  pageMuted: string;
  pageBorder: string;
  surface: string;
  surfaceElevated: string;
  surfaceSubtle: string;
  primary: string;
  onPrimary: string;
  accent: string;
  accentSoft: string;
  onAccentSoft: string;
  divider: string;
  text: string;
  textMuted: string;
  linkColor: string;
  swatches: { name: string; hex: string }[];
}

export interface EraProfile {
  id: EraId;
  accession: string;
  index: number;
  name: string;
  shortName: string;
  englishName: string;
  years: string;
  yearRange: [number, number];
  metaphor: string;
  tagline: string;
  history: string;
  principles: { title: string; detail: string }[];
  fontLabel: string;
  widgetFontFamily: string;
  radiusLabel: string;
  radiusButton: string;
  radiusCard: string;
  radiusInput: string;
  radiusFab: string;
  elevationLabel: string;
  elevationCard: string;
  elevationFab: string;
  motionLabel: string;
  motionCurve: string;
  motionDuration: string;
  darkMode: boolean;
  iconStyleLabel: string;
  hasRipple: boolean;
  hasDynamicColor: boolean;
  hasMorph: boolean;
  hasEnergy: boolean;
  palette: EraPalette;
  keyMilestone: string;
  signatureComponents: string[];
}

export const ERAS: EraProfile[] = [
  {
    id: 'classic',
    accession: 'EXH. 01',
    index: 1,
    name: 'Early Classic',
    shortName: 'Classic',
    englishName: 'Web 1.0 / 2.0 Classic',
    years: '1998–2011',
    yearRange: [1998, 2011],
    metaphor: '纯白纸面与蓝链索引',
    tagline: '极简搜索框、高对比蓝色超链接与轻拟物灰渐变按钮。',
    history:
      '从斯坦福宿舍诞生的搜索引擎确立了以效率为核心的克制美学：大面积纯白背景、高对比度蓝色未访问链接（#1122CC）与紫色已访问链接，搭配轻度斜角高光按钮与清晰的水平分隔线。一切视觉元素只为尽快将用户送往目标网页。',
    principles: [
      { title: '零干扰白底', detail: '将 85% 以上视口留给空白与核心搜索栏，拒绝任何多余装饰。' },
      { title: '语义超链接色彩', detail: '蓝色表示可点击链接，绿色展示目标网址，灰色提供摘要上下文。' },
      { title: '拟物微渐变控件', detail: '早期系统级按钮采用 1px 灰框与上下双色线性渐变呈现可按压感。' },
    ],
    fontLabel: 'Arial / Georgia / 系统默认',
    widgetFontFamily: 'Arial, "Helvetica Neue", "Microsoft YaHei", sans-serif',
    radiusLabel: '2px 锐利微圆角',
    radiusButton: '2px',
    radiusCard: '2px',
    radiusInput: '1px',
    radiusFab: '2px',
    elevationLabel: '无投影 · 1px 实线描边',
    elevationCard: 'none',
    elevationFab: 'inset 0 1px 0 rgba(255,255,255,0.8)',
    motionLabel: '瞬时硬切 · 无过渡',
    motionCurve: 'steps(1, end)',
    motionDuration: '0ms',
    darkMode: false,
    iconStyleLabel: '16px 小尺寸位图 / 经典四色字标',
    hasRipple: false,
    hasDynamicColor: false,
    hasMorph: false,
    hasEnergy: false,
    palette: {
      pageBg: '#FFFFFF',
      pageInk: '#222222',
      pageMuted: '#666666',
      pageBorder: '#CCCCCC',
      surface: '#FFFFFF',
      surfaceElevated: '#F5F5F5',
      surfaceSubtle: '#EFEFEF',
      primary: '#1155CC',
      onPrimary: '#FFFFFF',
      accent: '#008000',
      accentSoft: '#EBF3FA',
      onAccentSoft: '#1122CC',
      divider: '#DDDDDD',
      text: '#222222',
      textMuted: '#666666',
      linkColor: '#1122CC',
      swatches: [
        { name: 'Link Blue', hex: '#1122CC' },
        { name: 'Visited', hex: '#551A8B' },
        { name: 'URL Green', hex: '#008000' },
        { name: 'Button Gray', hex: '#E6E6E6' },
        { name: 'Hairline', hex: '#CCCCCC' },
      ],
    },
    keyMilestone: '1998 首页极简搜索 & 2004 Gmail 轻量化列表',
    signatureComponents: ['双斜角按钮', '经典蓝链搜索结果', '1px 表格分割栏'],
  },
  {
    id: 'holo',
    accession: 'EXH. 02',
    index: 2,
    name: 'Holo',
    shortName: 'Holo',
    englishName: 'Android 4.0 Holo Design',
    years: '2011–2014',
    yearRange: [2011, 2014],
    metaphor: '全息光束与暗夜几何',
    tagline: '深色炭黑基调、标志性电光蓝（Holo Blue）、硬朗直角与细线分割。',
    history:
      '随 Android 4.0 Ice Cream Sandwich 亮相，Holo 是 Google 第一次系统化统一移动视觉语言。它彻底告别了拟物皮革与厚重光泽，转向扁平、锋利、富有科幻感的暗色基调与电光蓝交互高亮，并引入 Action Bar 与滑动标签页规范。',
    principles: [
      { title: 'Holo Blue 焦点光', detail: '用 #33B5E5 电光蓝精准指示按压、选中下划线与滑块进度。' },
      { title: '极薄几何层级', detail: '以 1px 细线与底部发光括号线取代厚重边框或大圆角卡片。' },
      { title: '简洁 Action Bar', detail: '顶部常驻功能栏收敛核心操作与溢位菜单，底部配备虚拟导航键。' },
    ],
    fontLabel: '紧缩几何无衬线 (Thin / Condensed)',
    widgetFontFamily: '"Plus Jakarta Sans", "PingFang SC", system-ui, sans-serif',
    radiusLabel: '0–2px 硬朗直角',
    radiusButton: '1px',
    radiusCard: '2px',
    radiusInput: '0px',
    radiusFab: '2px',
    elevationLabel: '平铺 · 发光线条提示',
    elevationCard: '0 1px 0 rgba(255,255,255,0.08)',
    elevationFab: '0 0 12px rgba(51,181,229,0.4)',
    motionLabel: '干脆淡入 · 线性滑移',
    motionCurve: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    motionDuration: '160ms',
    darkMode: true,
    iconStyleLabel: '1.5px 锐利白色线性图标',
    hasRipple: false,
    hasDynamicColor: false,
    hasMorph: false,
    hasEnergy: false,
    palette: {
      pageBg: '#0E1012',
      pageInk: '#F3F4F6',
      pageMuted: '#9EA7AE',
      pageBorder: '#2C3136',
      surface: '#181B1E',
      surfaceElevated: '#23272B',
      surfaceSubtle: '#121518',
      primary: '#33B5E5',
      onPrimary: '#08151A',
      accent: '#0099CC',
      accentSoft: 'rgba(51, 181, 229, 0.16)',
      onAccentSoft: '#7BD8F8',
      divider: '#33393F',
      text: '#F5F7F9',
      textMuted: '#A0AAB2',
      linkColor: '#33B5E5',
      swatches: [
        { name: 'Holo Blue', hex: '#33B5E5' },
        { name: 'Deep Cyan', hex: '#0099CC' },
        { name: 'Carbon', hex: '#181B1E' },
        { name: 'Surface', hex: '#23272B' },
        { name: 'Divider', hex: '#33393F' },
      ],
    },
    keyMilestone: '2011 Android 4.0 ICS & 统一 Action Bar 规范',
    signatureComponents: ['底部 U 型输入框', '电光蓝高亮 Tab 栏', 'ON/OFF 矩形拨块开关'],
  },
  {
    id: 'md1',
    accession: 'EXH. 03',
    index: 3,
    name: 'Material Design 1',
    shortName: 'MD 1',
    englishName: 'Quantum Paper Era',
    years: '2014–2017',
    yearRange: [2014, 2017],
    metaphor: '量子纸墨与真实 Z 轴',
    tagline: '多层纸张物理阴影、高饱和主色撞色、FAB 悬浮按钮与点击水波纹。',
    history:
      '在 2014 Google I/O 发布的 Material Design 1 将真实世界的纸张与墨水抽象为数字化材质：每一张卡片都有精确的 Z 轴高度（dp）并投下双层漫反射阴影；水波纹（Ink Ripple）从指尖触点向外扩散，标志性的圆形悬浮操作按钮（FAB）浮于界面之上。',
    principles: [
      { title: '纸张层级 (Elevation)', detail: '通过 2dp–24dp 的环境光与直射光双阴影明确元素前后关系。' },
      { title: '墨水反馈 (Ink Ripple)', detail: '所有点击皆从按压坐标荡开物理水波纹，连接动作与视觉反馈。' },
      { title: '大胆撞色与 FAB', detail: '用高饱和主色（如 Indigo 500）配对比强调色（Pink A200）突出主行动。' },
    ],
    fontLabel: '标准无衬线 (Regular / Medium)',
    widgetFontFamily: '"Plus Jakarta Sans", "PingFang SC", system-ui, sans-serif',
    radiusLabel: '2px 纸卡 · 50% 圆形 FAB',
    radiusButton: '2px',
    radiusCard: '2px',
    radiusInput: '0px',
    radiusFab: '9999px',
    elevationLabel: '双层真实投影 (2–12dp)',
    elevationCard: '0 2px 2px rgba(0,0,0,0.14), 0 3px 1px -2px rgba(0,0,0,0.12), 0 1px 5px rgba(0,0,0,0.2)',
    elevationFab: '0 6px 10px rgba(0,0,0,0.18), 0 1px 18px rgba(0,0,0,0.12), 0 3px 5px -1px rgba(0,0,0,0.24)',
    motionLabel: 'Fast Out, Slow In',
    motionCurve: 'cubic-bezier(0.4, 0, 0.2, 1)',
    motionDuration: '260ms',
    darkMode: false,
    iconStyleLabel: '24px 实心几何填充图标',
    hasRipple: true,
    hasDynamicColor: false,
    hasMorph: false,
    hasEnergy: false,
    palette: {
      pageBg: '#EEEEEE',
      pageInk: '#212121',
      pageMuted: '#757575',
      pageBorder: '#D6D6D6',
      surface: '#FFFFFF',
      surfaceElevated: '#FFFFFF',
      surfaceSubtle: '#F5F5F5',
      primary: '#3F51B5',
      onPrimary: '#FFFFFF',
      accent: '#FF4081',
      accentSoft: '#E8EAF6',
      onAccentSoft: '#303F9F',
      divider: '#E0E0E0',
      text: '#212121',
      textMuted: '#757575',
      linkColor: '#3F51B5',
      swatches: [
        { name: 'Indigo 500', hex: '#3F51B5' },
        { name: 'Indigo 700', hex: '#303F9F' },
        { name: 'Pink A200', hex: '#FF4081' },
        { name: 'Paper White', hex: '#FFFFFF' },
        { name: 'Canvas Gray', hex: '#EEEEEE' },
      ],
    },
    keyMilestone: '2014 Google I/O 发布 Quantum Paper 与 Android Lollipop',
    signatureComponents: ['圆形悬浮按钮 FAB', '物理水波纹按钮', '纯色 56dp 顶部 App Bar'],
  },
  {
    id: 'md2',
    accession: 'EXH. 04',
    index: 4,
    name: 'Material Design 2',
    shortName: 'MD 2',
    englishName: 'Material Theming',
    years: '2018–2021',
    yearRange: [2018, 2021],
    metaphor: '开放留白与品牌主题化',
    tagline: '大面积纯白画布、圆角描边卡片、清爽线框图标与 Google Blue。',
    history:
      '随着品牌需要更清晰的个性区分，Material Design 2（Material Theming）褪去了厚重的彩色顶栏，转而拥抱大面积洁白留白、柔和圆角（8px–24px）以及四色点缀。Gmail、Drive 与 Photos 在这一时期确立了经典的“圆角搜索药丸 + 白色描边卡片”秩序。',
    principles: [
      { title: '白底克制秩序', detail: '用柔和的 1px 灰色描边和极轻阴影取代满屏实色顶栏与厚投影。' },
      { title: '更友好的圆角体系', detail: '卡片统一至 8px，输入框与悬浮按钮进化为舒展的胶囊与扩展形。' },
      { title: '清晰的双态图标', detail: '广泛采用圆润的描边图标（Outlined），选中态切换为柔和蓝底填充。' },
    ],
    fontLabel: '几何人文无衬线 (500 / 700)',
    widgetFontFamily: '"Plus Jakarta Sans", "PingFang SC", system-ui, sans-serif',
    radiusLabel: '8px 卡片 · 4px 按钮 · 24px 搜素栏',
    radiusButton: '4px',
    radiusCard: '8px',
    radiusInput: '8px',
    radiusFab: '9999px',
    elevationLabel: '柔和浅阴影 + 1px #DADCE0 描边',
    elevationCard: '0 1px 2px rgba(60,64,67,0.12), 0 1px 3px 1px rgba(60,64,67,0.06)',
    elevationFab: '0 3px 6px rgba(60,64,67,0.2), 0 1px 10px rgba(60,64,67,0.12)',
    motionLabel: 'Standard Decelerate',
    motionCurve: 'cubic-bezier(0.2, 0, 0, 1)',
    motionDuration: '220ms',
    darkMode: false,
    iconStyleLabel: '圆润 2px 描边图标与品牌四色点缀',
    hasRipple: true,
    hasDynamicColor: false,
    hasMorph: false,
    hasEnergy: false,
    palette: {
      pageBg: '#F8F9FA',
      pageInk: '#202124',
      pageMuted: '#5F6368',
      pageBorder: '#DADCE0',
      surface: '#FFFFFF',
      surfaceElevated: '#FFFFFF',
      surfaceSubtle: '#F1F3F4',
      primary: '#1A73E8',
      onPrimary: '#FFFFFF',
      accent: '#188038',
      accentSoft: '#E8F0FE',
      onAccentSoft: '#1967D2',
      divider: '#DADCE0',
      text: '#202124',
      textMuted: '#5F6368',
      linkColor: '#1A73E8',
      swatches: [
        { name: 'Google Blue', hex: '#1A73E8' },
        { name: 'Blue Tint', hex: '#E8F0FE' },
        { name: 'Ink', hex: '#202124' },
        { name: 'Border', hex: '#DADCE0' },
        { name: 'Surface', hex: '#F8F9FA' },
      ],
    },
    keyMilestone: '2018 Google I/O Material Theming 与新版 Gmail / Chrome',
    signatureComponents: ['圆角搜索栏', '扩展胶囊 FAB', '1px 细描边内容卡'],
  },
  {
    id: 'md3',
    accession: 'EXH. 05',
    index: 5,
    name: 'Material 3 / You',
    shortName: 'M3 You',
    englishName: 'Material You (Dynamic Color)',
    years: '2021–2024',
    yearRange: [2021, 2024],
    metaphor: '因人而异的色调容器',
    tagline: '基于 HCT 色彩空间的动态取色、色调层次取代重阴影、全胶囊按钮。',
    history:
      '随 Android 12 发布的 Material You（Material 3）将“个性化”提升到系统底层。它引入感知均匀的 HCT 色彩空间，能够从用户的壁纸自动提取一整套无障碍高对比度色阶；大圆角（16–28px）与柔和表面色阶（Tonal Elevation）让界面显得温暖而克制。',
    principles: [
      { title: '动态取色引擎', detail: '单一壁纸种子色即可派生 Primary、Secondary、Tertiary 与 Surface 全系角色。' },
      { title: '色调替代重阴影', detail: '用微弱的主色表面叠加区分层级，大幅减少硬投影带来的视觉噪音。' },
      { title: '饱满胶囊与圆角', detail: '按钮全面胶囊化，导航栏采用宽大的高亮胶囊指示当前所在位置。' },
    ],
    fontLabel: '均衡几何无衬线 (Regular / SemiBold)',
    widgetFontFamily: '"Plus Jakarta Sans", "PingFang SC", system-ui, sans-serif',
    radiusLabel: '24px 容器 · 9999px 全胶囊按钮',
    radiusButton: '9999px',
    radiusCard: '24px',
    radiusInput: '28px',
    radiusFab: '16px',
    elevationLabel: 'Tonal 色调层级 (0dp 主导)',
    elevationCard: '0 1px 2px rgba(0,0,0,0.04)',
    elevationFab: '0 4px 10px rgba(0,0,0,0.12)',
    motionLabel: 'Emphasized Decelerate',
    motionCurve: 'cubic-bezier(0.05, 0.7, 0.1, 1)',
    motionDuration: '280ms',
    darkMode: false,
    iconStyleLabel: '圆角均衡填充/线框双态图标',
    hasRipple: true,
    hasDynamicColor: true,
    hasMorph: false,
    hasEnergy: false,
    palette: {
      pageBg: '#F8FAFD',
      pageInk: '#1F1F1F',
      pageMuted: '#444746',
      pageBorder: '#C4C7C5',
      surface: '#FFFFFF',
      surfaceElevated: '#EFF3F8',
      surfaceSubtle: '#E4EAF2',
      primary: '#0B57D0',
      onPrimary: '#FFFFFF',
      accent: '#C2E7FF',
      accentSoft: '#D3E3FD',
      onAccentSoft: '#041E49',
      divider: '#E1E3E1',
      text: '#1F1F1F',
      textMuted: '#444746',
      linkColor: '#0B57D0',
      swatches: [
        { name: 'Primary', hex: '#0B57D0' },
        { name: 'Container', hex: '#D3E3FD' },
        { name: 'Secondary', hex: '#C2E7FF' },
        { name: 'Tertiary', hex: '#C4EED0' },
        { name: 'Surface', hex: '#EFF3F8' },
      ],
    },
    keyMilestone: '2021 Android 12 Monet 动态取色与全系统胶囊语言',
    signatureComponents: ['圆角方形 FAB (16px)', '全胶囊主/色调按钮', '胶囊高亮底部导航'],
  },
  {
    id: 'expressive',
    accession: 'EXH. 06',
    index: 6,
    name: 'Material 3 Expressive',
    shortName: 'Expressive',
    englishName: 'Material 3 Expressive',
    years: '2025–2026',
    yearRange: [2025, 2026],
    metaphor: '情绪张力与弹性形变',
    tagline: '可变字体动态字重、Shape Morphing 几何形变、物理弹簧动效与对比色彩。',
    history:
      '作为 M3 诞生以来最重要的一次情绪化进化，Material 3 Expressive 基于大规模用户研究：人们不仅需要清晰易用，也渴望充满生命力的交互。它打破了过于统一的圆角与保守配色，让按钮在点击与悬停间平滑形变，并用弹簧曲线与超大数字排版引导目光。',
    principles: [
      { title: '动态形变 (Shape Morphing)', detail: '容器与按钮在空闲、悬停、按下三种状态间在圆角矩形与有机圆形间自然变形。' },
      { title: '弹性物理运动', detail: '用带轻微过冲的弹簧曲线替代机械缓动，让每次交互自带生命弹性。' },
      { title: '强对比与超大数字', detail: '组合对比鲜明的容器形状、饱和色调与可变字重超大数字，提升视觉记忆点。' },
    ],
    fontLabel: '可变字重 / 宽幅标题 (Variable Font)',
    widgetFontFamily: '"Plus Jakarta Sans", "PingFang SC", system-ui, sans-serif',
    radiusLabel: '混搭对比圆角 · 32px / 12px / 异形',
    radiusButton: '18px',
    radiusCard: '28px',
    radiusInput: '24px',
    radiusFab: '22px',
    elevationLabel: '高饱和色块对比 + 弹性位移动效',
    elevationCard: '0 2px 10px rgba(74,29,150,0.06)',
    elevationFab: '0 8px 20px rgba(103,80,164,0.28)',
    motionLabel: 'Expressive Spring (弹性过冲)',
    motionCurve: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    motionDuration: '380ms',
    darkMode: false,
    iconStyleLabel: '高对比粗细混搭 · 动态填充图标',
    hasRipple: true,
    hasDynamicColor: true,
    hasMorph: true,
    hasEnergy: false,
    palette: {
      pageBg: '#F6F1FC',
      pageInk: '#1E162B',
      pageMuted: '#5B4D70',
      pageBorder: '#DCD0EE',
      surface: '#FFFFFF',
      surfaceElevated: '#EFE7FA',
      surfaceSubtle: '#E6DCF7',
      primary: '#6A30C4',
      onPrimary: '#FFFFFF',
      accent: '#C92C6D',
      accentSoft: '#EAD9FF',
      onAccentSoft: '#2E0966',
      divider: '#E2D6F3',
      text: '#1E162B',
      textMuted: '#5B4D70',
      linkColor: '#6A30C4',
      swatches: [
        { name: 'Vibrant Violet', hex: '#6A30C4' },
        { name: 'Expressive Rose', hex: '#C92C6D' },
        { name: 'Orchid Wash', hex: '#EAD9FF' },
        { name: 'Deep Ink', hex: '#1E162B' },
        { name: 'Soft Mist', hex: '#F6F1FC' },
      ],
    },
    keyMilestone: '2025 发布 · 2026 全面落地 Phone / Clock / Compose',
    signatureComponents: ['有机形变徽章/按钮', '弹性分段按钮组', '超大表现力数字排版'],
  },
  {
    id: 'energy',
    accession: 'EXH. 07',
    index: 7,
    name: 'AI Era “Energy”',
    shortName: 'AI Energy',
    englishName: 'Generative Energy Design',
    years: '2026–',
    yearRange: [2026, 2026],
    metaphor: '克制幕后与光感能量',
    tagline: '平时安静透明，协作时以发光渐变边缘与半透明分层呼应“正在思考”。',
    history:
      '面对生成式 AI 时代，软件从被动等待指令的工具转变为积极协作的伙伴。Google 以 “Energy（能量）” 作为核心隐喻：界面本身极度克制干净，应用图标转向单主色提升识别效率；只有在聚焦输入、聆听或推理时，暗色半透明的 “Ask Anything” 输入条边缘才会流淌起柔和的多色光谱光晕。',
    principles: [
      { title: '克制呈现 Energy', detail: '能量光效不常驻抢戏，仅在主动协作状态浮现，把舞台留给内容本身。' },
      { title: '半透明深度层次', detail: '深邃玻璃感容器配合精细微光描边，传达感知、理解与流式生成的质感。' },
      { title: '单主色精简识别', detail: '图标减少四色视觉噪音，转向单主色与渐变核心标识，降低认知疲劳。' },
    ],
    fontLabel: '清晰几何无衬线 + 等宽数字',
    widgetFontFamily: '"Plus Jakarta Sans", "PingFang SC", system-ui, sans-serif',
    radiusLabel: '26px 流光输入条 · 20px 柔和容器',
    radiusButton: '9999px',
    radiusCard: '22px',
    radiusInput: '26px',
    radiusFab: '9999px',
    elevationLabel: '半透明磨砂 + 动态光谱边缘光',
    elevationCard: '0 8px 32px rgba(0,0,0,0.32)',
    elevationFab: '0 0 24px rgba(138,180,248,0.28)',
    motionLabel: 'Fluid Energy (流式呼吸)',
    motionCurve: 'cubic-bezier(0.16, 1, 0.3, 1)',
    motionDuration: '320ms',
    darkMode: true,
    iconStyleLabel: '单主色精简符号与渐变 G 标识',
    hasRipple: false,
    hasDynamicColor: false,
    hasMorph: false,
    hasEnergy: true,
    palette: {
      pageBg: '#0B0E14',
      pageInk: '#F1F5FB',
      pageMuted: '#98A2B3',
      pageBorder: '#232936',
      surface: '#141923',
      surfaceElevated: '#1C2230',
      surfaceSubtle: '#10141D',
      primary: '#8AB4F8',
      onPrimary: '#081224',
      accent: '#C58AF9',
      accentSoft: 'rgba(138, 180, 248, 0.14)',
      onAccentSoft: '#D2E3FC',
      divider: '#232A38',
      text: '#F1F5FB',
      textMuted: '#9AA5B8',
      linkColor: '#8AB4F8',
      swatches: [
        { name: 'Void Ink', hex: '#0B0E14' },
        { name: 'Glass Slate', hex: '#141923' },
        { name: 'Luminous Blue', hex: '#8AB4F8' },
        { name: 'Aura Violet', hex: '#C58AF9' },
        { name: 'Warm Glow', hex: '#FDD663' },
      ],
    },
    keyMilestone: '2026 AI 原生设计语言与单主色精简图标革新',
    signatureComponents: ['流光边框 Ask Anything 条', '静默/聆听/推理三态反馈', '渐变核心标识'],
  },
];

export const ERA_MAP: Record<EraId, EraProfile> = ERAS.reduce(
  (acc, era) => {
    acc[era.id] = era;
    return acc;
  },
  {} as Record<EraId, EraProfile>
);

const DARK_DYNAMIC_SEEDS: Record<DynamicSeedId, DynamicSeedPalette> = {
  ocean: {
    id: 'ocean',
    label: '蔚蓝海域',
    swatch: '#A8C7FA',
    primary: '#A8C7FA',
    onPrimary: '#062E6F',
    primaryContainer: '#0842A0',
    onPrimaryContainer: '#D3E3FD',
    secondaryContainer: '#004A77',
    onSecondaryContainer: '#C2E7FF',
    tertiaryContainer: '#0F5223',
    onTertiaryContainer: '#C4EED0',
    surface: '#111318',
    surfaceVariant: '#444746',
    surfaceContainer: '#1A1D24',
    surfaceContainerHigh: '#232730',
    outline: '#8E918F',
    outlineVariant: '#383C44',
    text: '#E3E3E3',
    textMuted: '#A8ABB2',
  },
  sage: {
    id: 'sage',
    label: '鼠尾草绿',
    swatch: '#9CD67D',
    primary: '#9CD67D',
    onPrimary: '#123800',
    primaryContainer: '#215106',
    onPrimaryContainer: '#B7F397',
    secondaryContainer: '#3E4A35',
    onSecondaryContainer: '#D9E7CB',
    tertiaryContainer: '#1E4E4E',
    onTertiaryContainer: '#BCECEB',
    surface: '#121510',
    surfaceVariant: '#43483E',
    surfaceContainer: '#1A1E17',
    surfaceContainerHigh: '#242920',
    outline: '#8D9286',
    outlineVariant: '#3A4035',
    text: '#E2E4DD',
    textMuted: '#A5AB9E',
  },
  terracotta: {
    id: 'terracotta',
    label: '暮霞陶土',
    swatch: '#FFB596',
    primary: '#FFB596',
    onPrimary: '#5A1B00',
    primaryContainer: '#7B2F0E',
    onPrimaryContainer: '#FFDBCE',
    secondaryContainer: '#5D4035',
    onSecondaryContainer: '#F5DDD4',
    tertiaryContainer: '#544618',
    onTertiaryContainer: '#F2E2B1',
    surface: '#181210',
    surfaceVariant: '#53433D',
    surfaceContainer: '#221A17',
    surfaceContainerHigh: '#2D2320',
    outline: '#A08C85',
    outlineVariant: '#463833',
    text: '#ECE0DC',
    textMuted: '#B8A59E',
  },
  violet: {
    id: 'violet',
    label: '深空紫罗兰',
    swatch: '#D0BCFF',
    primary: '#D0BCFF',
    onPrimary: '#381E72',
    primaryContainer: '#4F378B',
    onPrimaryContainer: '#EADDFF',
    secondaryContainer: '#4A4458',
    onSecondaryContainer: '#E8DEF8',
    tertiaryContainer: '#633B48',
    onTertiaryContainer: '#FFD8E4',
    surface: '#141218',
    surfaceVariant: '#49454F',
    surfaceContainer: '#1D1A23',
    surfaceContainerHigh: '#27232E',
    outline: '#938F99',
    outlineVariant: '#3F3A47',
    text: '#E6E0E9',
    textMuted: '#AEA6B8',
  },
};

export function getDynamicSeedPalette(
  seed: DynamicSeedId,
  dark = false
): DynamicSeedPalette {
  return dark ? DARK_DYNAMIC_SEEDS[seed] : DYNAMIC_SEEDS[seed];
}

export function getResolvedPalette(
  era: EraProfile,
  seed: DynamicSeedId,
  dark = false
): EraPalette {
  if (era.hasDynamicColor) {
    const s = getDynamicSeedPalette(seed, dark);
    if (era.id === 'md3') {
      return {
        ...era.palette,
        pageBg: s.surface,
        pageInk: s.text,
        pageMuted: s.textMuted,
        pageBorder: s.outlineVariant,
        surface: dark ? s.surfaceContainer : '#FFFFFF',
        surfaceElevated: s.surfaceContainer,
        surfaceSubtle: s.surfaceContainerHigh,
        primary: s.primary,
        onPrimary: s.onPrimary,
        accent: s.secondaryContainer,
        accentSoft: s.primaryContainer,
        onAccentSoft: s.onPrimaryContainer,
        divider: s.outlineVariant,
        text: s.text,
        textMuted: s.textMuted,
        linkColor: s.primary,
        swatches: [
          { name: 'Primary', hex: s.primary },
          { name: 'Container', hex: s.primaryContainer },
          { name: 'Secondary', hex: s.secondaryContainer },
          { name: 'Tertiary', hex: s.tertiaryContainer },
          { name: 'Surface', hex: s.surfaceContainer },
        ],
      };
    }
    return {
      ...era.palette,
      pageBg: dark ? s.surface : s.surfaceContainer,
      pageInk: s.text,
      pageMuted: s.textMuted,
      pageBorder: s.outlineVariant,
      surface: dark ? s.surfaceContainerHigh : '#FFFFFF',
      surfaceElevated: dark ? s.surfaceContainer : s.surface,
      surfaceSubtle: dark ? s.surfaceContainer : s.surfaceContainerHigh,
      primary: s.primary,
      onPrimary: s.onPrimary,
      accent: s.tertiaryContainer,
      accentSoft: s.primaryContainer,
      onAccentSoft: s.onPrimaryContainer,
      divider: s.outlineVariant,
      text: s.text,
      textMuted: s.textMuted,
      linkColor: s.primary,
      swatches: [
        { name: 'Seed Primary', hex: s.primary },
        { name: 'Vibrant Wash', hex: s.primaryContainer },
        { name: 'Secondary', hex: s.secondaryContainer },
        { name: 'Contrast Note', hex: s.tertiaryContainer },
        { name: 'Canvas', hex: dark ? s.surface : s.surfaceContainer },
      ],
    };
  }

  // Holo authentic Light Theme (Android 4.0 Theme.Holo.Light)
  if (era.id === 'holo' && !dark) {
    return {
      ...era.palette,
      pageBg: '#F3F3F3',
      pageInk: '#222222',
      pageMuted: '#666666',
      pageBorder: '#CCCCCC',
      surface: '#FFFFFF',
      surfaceElevated: '#EAEAEA',
      surfaceSubtle: '#E2E2E2',
      primary: '#0099CC',
      onPrimary: '#FFFFFF',
      accent: '#33B5E5',
      accentSoft: 'rgba(51, 181, 229, 0.16)',
      onAccentSoft: '#006E94',
      divider: '#D4D4D4',
      text: '#222222',
      textMuted: '#666666',
      linkColor: '#0099CC',
      swatches: [
        { name: 'Holo Dark Blue', hex: '#0099CC' },
        { name: 'Holo Blue', hex: '#33B5E5' },
        { name: 'Action Bar', hex: '#EAEAEA' },
        { name: 'Light Surface', hex: '#FFFFFF' },
        { name: 'Hairline', hex: '#CCCCCC' },
      ],
    };
  }

  // AI Era Energy authentic Light Theme (2026)
  if (era.id === 'energy' && !dark) {
    return {
      ...era.palette,
      pageBg: '#F6F8FC',
      pageInk: '#1A202C',
      pageMuted: '#5A6475',
      pageBorder: '#DCE2EC',
      surface: '#FFFFFF',
      surfaceElevated: '#F0F4FA',
      surfaceSubtle: '#E6ECF5',
      primary: '#1A73E8',
      onPrimary: '#FFFFFF',
      accent: '#7C4DFF',
      accentSoft: 'rgba(26, 115, 232, 0.12)',
      onAccentSoft: '#0B57D0',
      divider: '#E2E8F0',
      text: '#1A202C',
      textMuted: '#5A6475',
      linkColor: '#1A73E8',
      swatches: [
        { name: 'Cloud Canvas', hex: '#F6F8FC' },
        { name: 'Pure Surface', hex: '#FFFFFF' },
        { name: 'Energy Blue', hex: '#1A73E8' },
        { name: 'Soft Violet', hex: '#7C4DFF' },
        { name: 'Warm Glow', hex: '#FDD663' },
      ],
    };
  }

  if (!dark || era.darkMode) {
    return era.palette;
  }

  // Authentic Dark Mode adaptations for historically light eras (Classic, MD1, MD2)
  if (era.id === 'classic') {
    return {
      ...era.palette,
      pageBg: '#121418',
      pageInk: '#E4E7EC',
      pageMuted: '#98A2B3',
      pageBorder: '#2E333C',
      surface: '#191C22',
      surfaceElevated: '#21252D',
      surfaceSubtle: '#262B35',
      primary: '#7AB2FF',
      onPrimary: '#0B1628',
      accent: '#63C776',
      accentSoft: '#1E2D45',
      onAccentSoft: '#A6CBFF',
      divider: '#2E333C',
      text: '#E4E7EC',
      textMuted: '#98A2B3',
      linkColor: '#7AB2FF',
      swatches: [
        { name: 'Link Blue', hex: '#7AB2FF' },
        { name: 'Visited', hex: '#C09BFF' },
        { name: 'URL Green', hex: '#63C776' },
        { name: 'Button Dark', hex: '#262B35' },
        { name: 'Hairline', hex: '#3A404B' },
      ],
    };
  }

  if (era.id === 'md1') {
    return {
      ...era.palette,
      pageBg: '#161616',
      pageInk: '#F0F0F0',
      pageMuted: '#A8A8A8',
      pageBorder: '#333333',
      surface: '#242424',
      surfaceElevated: '#2C2C2C',
      surfaceSubtle: '#1E1E1E',
      primary: '#5C6BC0',
      onPrimary: '#FFFFFF',
      accent: '#FF4081',
      accentSoft: '#283052',
      onAccentSoft: '#C5CAE9',
      divider: '#383838',
      text: '#F0F0F0',
      textMuted: '#A8A8A8',
      linkColor: '#9FA8DA',
      swatches: [
        { name: 'Indigo 400', hex: '#5C6BC0' },
        { name: 'Indigo 800', hex: '#283593' },
        { name: 'Pink A200', hex: '#FF4081' },
        { name: 'Dark Paper', hex: '#242424' },
        { name: 'Backdrop', hex: '#161616' },
      ],
    };
  }

  // MD2 authentic Google Dark Theme (2019)
  return {
    ...era.palette,
    pageBg: '#17181B',
    pageInk: '#E8EAED',
    pageMuted: '#9AA0A6',
    pageBorder: '#3C4043',
    surface: '#202124',
    surfaceElevated: '#292A2D',
    surfaceSubtle: '#2D2F34',
    primary: '#8AB4F8',
    onPrimary: '#0B1A33',
    accent: '#81C995',
    accentSoft: '#1D2E49',
    onAccentSoft: '#AECBFA',
    divider: '#3C4043',
    text: '#E8EAED',
    textMuted: '#9AA0A6',
    linkColor: '#8AB4F8',
    swatches: [
      { name: 'Google Blue', hex: '#8AB4F8' },
      { name: 'Blue Tint', hex: '#1D2E49' },
      { name: 'Dark Ink', hex: '#E8EAED' },
      { name: 'Outline', hex: '#3C4043' },
      { name: 'Surface', hex: '#202124' },
    ],
  };
}

export interface TokenExportLocaleOverride {
  metaphor?: string;
  motionLabel?: string;
  appearanceLabel?: string;
}

export function buildTokenExportCss(
  era: EraProfile,
  seed: DynamicSeedId,
  dark = false,
  override?: TokenExportLocaleOverride
): string {
  const p = getResolvedPalette(era, seed, dark);
  const metaphor = override?.metaphor ?? era.metaphor;
  const appearance = override?.appearanceLabel ?? (dark ? 'Dark' : 'Light');
  return `/* ${era.name} (${era.years}) — ${metaphor} [${appearance}] */
:root {
  --ui-era-bg: ${p.pageBg};
  --ui-era-surface: ${p.surface};
  --ui-era-surface-elevated: ${p.surfaceElevated};
  --ui-era-primary: ${p.primary};
  --ui-era-on-primary: ${p.onPrimary};
  --ui-era-accent-soft: ${p.accentSoft};
  --ui-era-on-accent-soft: ${p.onAccentSoft};
  --ui-era-text: ${p.text};
  --ui-era-text-muted: ${p.textMuted};
  --ui-era-divider: ${p.divider};

  --ui-radius-button: ${era.radiusButton};
  --ui-radius-card: ${era.radiusCard};
  --ui-radius-input: ${era.radiusInput};
  --ui-radius-fab: ${era.radiusFab};

  --ui-elevation-card: ${era.elevationCard};
  --ui-elevation-fab: ${era.elevationFab};

  --ui-motion-curve: ${era.motionCurve};
  --ui-motion-duration: ${era.motionDuration};
}`;
}

export function buildTokenExportJson(
  era: EraProfile,
  seed: DynamicSeedId,
  dark = false,
  override?: TokenExportLocaleOverride
): string {
  const p = getResolvedPalette(era, seed, dark);
  return JSON.stringify(
    {
      era: era.id,
      name: era.name,
      years: era.years,
      appearance: dark ? 'dark' : 'light',
      metaphor: override?.metaphor ?? era.metaphor,
      dynamicSeed: era.hasDynamicColor ? seed : null,
      color: {
        background: p.pageBg,
        surface: p.surface,
        surfaceElevated: p.surfaceElevated,
        primary: p.primary,
        onPrimary: p.onPrimary,
        accentSoft: p.accentSoft,
        onAccentSoft: p.onAccentSoft,
        text: p.text,
        textMuted: p.textMuted,
        divider: p.divider,
      },
      shape: {
        button: era.radiusButton,
        card: era.radiusCard,
        input: era.radiusInput,
        fab: era.radiusFab,
      },
      elevation: {
        card: era.elevationCard,
        fab: era.elevationFab,
      },
      motion: {
        label: override?.motionLabel ?? era.motionLabel,
        curve: era.motionCurve,
        duration: era.motionDuration,
      },
    },
    null,
    2
  );
}
