<div align="center">

# Google UI Archive · 演进档案馆

交互式数字博物馆，完整还原从 **Early Classic (1998)** 到 **2026 AI 时代 “Energy”** 的 **7 代 Google 设计语言**。

<p>
  <img src="https://img.shields.io/badge/Google-4285F4?style=flat-square&logo=google&logoColor=white" alt="Google" />
  <img src="https://img.shields.io/badge/Gemini_Helium-8E75B2?style=flat-square&logo=googlegemini&logoColor=white" alt="Gemini Helium" />
  <img src="https://img.shields.io/badge/Built_in-Google_AI_Studio-1A73E8?style=flat-square&logo=google&logoColor=white" alt="Google AI Studio" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=111827" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Node.js-%E2%89%A522-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js >= 22" />
  <img src="https://img.shields.io/badge/Deploy-GitHub_Pages-181717?style=flat-square&logo=github&logoColor=white" alt="GitHub Pages" />
</p>

</div>

## ✨ 制作说明

本项目在网页端使用 **[Google AI Studio](https://aistudio.google.com/)** 搭配 **Gemini Helium** 模型构建而成。纯前端零后端依赖，不调用运行时 AI API，可直接作为静态站点部署至 GitHub Pages。

## 🎨 收录时代（1998—2026）

| 展品 | 时代 | 年份 | 核心特征 |
| :--- | :--- | :--- | :--- |
| `EXH. 01` | Early Classic | 1998–2011 | 白底极简搜索、高对比蓝链、轻拟物斜角按钮 |
| `EXH. 02` | Holo | 2011–2014 | 炭黑底色、Holo Blue (`#33B5E5`) 电光蓝、直角细线 |
| `EXH. 03` | Material Design 1 | 2014–2017 | 纸墨层级阴影、高饱和撞色、圆形 FAB 与水波纹 |
| `EXH. 04` | Material Design 2 | 2018–2021 | 大面积留白、1px 圆角描边卡片、Google Blue |
| `EXH. 05` | Material 3 / You | 2021–2024 | 动态取色种子、色调层次替代重阴影、全胶囊按钮 |
| `EXH. 06` | Material 3 Expressive | 2025–2026 | 动态形变（Shape Morphing）、弹性曲线、强对比排版 |
| `EXH. 07` | AI Era “Energy” | 2026– | 克制分层、流光渐变边框 `Ask Anything` 三态反馈 |

## 🖼️ 七代风格预览（白天 / 黑夜）

> 所有预览图由 [`scripts/screenshot-previews.mjs`](scripts/screenshot-previews.mjs) 自动截取，共 14 张（7 代 × 白天/黑夜）。

| # | 时代 | ☀️ 白天 | 🌙 黑夜 |
| :---: | :--- | :---: | :---: |
| 01 | Early Classic | <img src="preview/01-classic-light.png" width="420" alt="Early Classic light" /> | <img src="preview/01-classic-dark.png" width="420" alt="Early Classic dark" /> |
| 02 | Holo | <img src="preview/02-holo-light.png" width="420" alt="Holo light" /> | <img src="preview/02-holo-dark.png" width="420" alt="Holo dark" /> |
| 03 | Material Design 1 | <img src="preview/03-material-1-light.png" width="420" alt="Material Design 1 light" /> | <img src="preview/03-material-1-dark.png" width="420" alt="Material Design 1 dark" /> |
| 04 | Material Design 2 | <img src="preview/04-material-2-light.png" width="420" alt="Material Design 2 light" /> | <img src="preview/04-material-2-dark.png" width="420" alt="Material Design 2 dark" /> |
| 05 | Material 3 / You | <img src="preview/05-material-3-light.png" width="420" alt="Material 3 light" /> | <img src="preview/05-material-3-dark.png" width="420" alt="Material 3 dark" /> |
| 06 | Material 3 Expressive | <img src="preview/06-material-3-expressive-light.png" width="420" alt="Material 3 Expressive light" /> | <img src="preview/06-material-3-expressive-dark.png" width="420" alt="Material 3 Expressive dark" /> |
| 07 | AI Era “Energy” | <img src="preview/07-ai-energy-light.png" width="420" alt="AI Era Energy light" /> | <img src="preview/07-ai-energy-dark.png" width="420" alt="AI Era Energy dark" /> |

## 🧭 核心模式

- **实时皮肤实验室**：一键切换全部 7 代皮肤与可交互组件沙盒（含 M3 动态取色种子、Shape Morphing 形变、AI Energy 三态流光演示）。
- **双风格分屏对比器**：支持并排双栏与可拖动卷帘两种视图，左右交互状态实时同步。
- **年代时间轴画廊**：按 1998 → 2026 编年展示背景、里程碑、色板与微件标本。
- **规范对照与 Token 导出**：横向对照核心参数，一键复制 CSS 变量或 JSON Token。
- **外观模式切换**：页面右下角支持 **跟随系统（默认）/ 白天 / 黑夜**。

## 🛠️ 技术栈与环境要求

- **Node.js**：`>= 22`（GitHub Actions 部署工作流使用 Node.js 22，预览截图为原生的 Chrome DevTools 协议脚本，无额外依赖）
- **前端框架**：React 19 + TypeScript + Vite 8
- **样式与动效**：Tailwind CSS v4（纯 CSS 合成层动效与 `prefers-reduced-motion` 支持）
- **图标库**：Lucide React + 自定义时代内联 SVG

## 🚀 本地运行与构建

```bash
# 安装依赖
npm install

# 启动本地开发服务
npm run dev

# 类型检查
npm run lint

# 构建生产静态产物（输出至 dist/，已配置相对路径 base: './'）
npm run build

# 重新生成 14 张预览截图（自动寻找本机 Chrome / Chromium / Edge）
npm run previews
```

预览脚本会按操作系统自动探测常见浏览器默认安装路径（Windows / Linux / macOS 的 Chrome、Chromium、Edge、Brave），也可以用 `--browser <path>` 或环境变量 `CHROME_PATH` 手动指定：

```bash
# 指定浏览器路径（示例：Linux）
node scripts/screenshot-previews.mjs --browser /usr/bin/chromium --build

# 直接截取线上已部署站点
node scripts/screenshot-previews.mjs --url https://somevincentzyumaths.github.io/google-ui-archive/
```

## 🌐 部署至 GitHub Pages

仓库已内置自动部署工作流 [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml)：

1. 在仓库页面打开 **Settings → Pages**。
2. 将 **Build and deployment → Source** 设为 **GitHub Actions**。
3. 之后每次推送至 `main` 或 `master` 分支，都会自动构建并发布到 GitHub Pages。
