# AGENTS.md

> 供 AI 编码 Agent 阅读的仓库事实与约定。通用测试规范见 [docs/agent-testing.md](docs/agent-testing.md)，GitHub Pages 发布核验见 [docs/agent-release.md](docs/agent-release.md)。
> 修改本文件需同步更新相关代码描述。

## 项目概述

Maison Élan 双语真丝方巾独立站概念项目（`maison-elan-storefront`）。React SPA，商品、内容、购物袋、心愿单、搜索与演示结算全部在浏览器中运行，无业务后端。`server/` 仅为可选健康检查 Express 应用，不参与核心链路。

路由采用 hash 模式，兼容 GitHub Pages 子路径：`#/`、`#/shop`、`#/products/:slug`、`#/atelier`、`#/journal`、`#/journal/:slug`、`#/wishlist`、`#/cart`、`#/checkout`、`#/order/:id`、`#/care`、`#/privacy`、`#/terms`。

## 技术栈

React 18 · TypeScript ~5.6 · Vite 6 · Tailwind CSS 3.4 · Radix UI Dialog · lucide-react · i18next（中/英）· Playwright（E2E）。状态用 React Context + `useState`；ESM；路径别名 `@` → `src/`。

## 目录结构

```
src/
├── main.tsx                 # 入口
├── App.tsx                  # 路由分发、全局搜索/购物袋抽屉、轻提示
├── types.ts                 # Product / CartLine / JournalArticle 等类型
├── i18n.ts                  # i18next 初始化 + zh/en UI 文案
├── index.css                # 自托管字体、基础样式、纹理、reveal/抽屉动效
├── components/              # Header/Footer/ProductCard/ScarfArt/CartDrawer/SearchOverlay 等
│   └── ui/button.tsx        # 品牌按钮
├── data/products.ts         # 六个丝巾商品（双语、配色、图案、故事、价格）
├── data/journal.ts          # 四篇双语手记
├── hooks/useHashRoute.ts    # hash 路由解析与页面切换滚动
├── hooks/useLocale.ts       # 语言与翻译
├── hooks/useSeo.ts          # 标题、meta、canonical、Product JSON-LD
├── hooks/useCart.ts         # CartContext hook
├── lib/cart.ts              # 购物袋行展开
├── lib/orders.ts            # 演示订单持久化
├── lib/utils.ts             # 金额、语言、localStorage、订单号
├── state/CartProvider.tsx   # 购物袋与心愿单状态、持久化
├── pages/                   # 页面级组件（Home/Shop/Product/Atelier/...）
└── assets/fonts/            # 自托管 Cormorant Garamond / Manrope
public/images/               # 本地 WebP 摄影素材
public/og-image.jpg          # 分享图
e2e/storefront.spec.ts       # 首页、筛选、搜索、心愿单、购物袋、结算、内容页 E2E
```

## 样式与视觉约定

- 品牌色板（`tailwind.config.js`）：`parchment #F3EEE5`（背景）、`sand #E6DBCA`（次级面板）、`ink #202923`（文字/深底）、`wine #6E2A2E`（强调）、`olive #58624B`、`gold #B48B55`。
- 字体：`font-display` 使用 Cormorant Garamond + 中文宋体回退；`font-sans` 使用 Manrope + 苹方/微软雅黑回退。
- 商品视觉由 `ScarfArt` 的六套 SVG 图案按配色板生成；不使用占位图。商品摄影为本地 WebP。
- 页面使用编辑式大留白、细边框、9–11px 大写 eyebrow；正文 11–15px。
- 样式只用 Tailwind 类名与 `index.css` utilities；不使用 CSS Modules 或 styled-components。
- 动效通过 `Reveal`（IntersectionObserver）与 Tailwind keyframes 实现，必须尊重 `prefers-reduced-motion`。

## 编码约定

- 路由页面放 `src/pages/`，以 `*Page.tsx` 命名；通用组件放 `src/components/`。
- 新增路由需同步：`Route` 联合类型、`parse()`、`App.tsx` 分发、页脚/导航入口与 E2E。
- 新增 UI 文案必须同步 `src/i18n.ts` 的 `en` 与 `zh`；商品/文章文案同步 `data/` 的双语字段。
- 金额使用 `formatPrice(usd, cny, locale)`；语言为 `zh` 时展示 CNY，`en` 时展示 USD。
- 新增资源路径必须相对（`./images/...` 或 CSS 相对导入），禁止以 `/` 开头的 public 绝对路径，以保证 GitHub Pages 子路径部署。
- `localStorage` 持久化一律 `try/catch` 包裹；现有 key：`i18nextLng`、`maison-elan-cart`、`maison-elan-wishlist`、`maison-elan-last-order`、`maison-elan-newsletter`。
- 抽屉内跳转使用 `event.preventDefault()` + 设置 `window.location.hash`，再关闭抽屉，避免元素卸载导致默认导航丢失。
- 搜索、购物袋、移动菜单使用封装 `Sheet`（Radix Dialog），保留焦点管理与 Esc 关闭。
- 结算为演示流程：不得保存卡号/CVC，不得暗示真实扣款。

## 验证命令

| 命令 | 作用 |
| --- | --- |
| `npm ci` / `npm install` | 安装依赖（缺 `node_modules` 时先装） |
| `npm run build` | `tsc -b && vite build`，产物到 `dist/` |
| `npm run lint` | ESLint，零警告通过 |
| `npx tsc -b --noEmit` | 仅类型检查 |
| `npx playwright test` | E2E，webServer 自动拉起 `npm run dev` |

E2E 执行约束与用例规范见 [docs/agent-testing.md](docs/agent-testing.md)。

## 不要做

- 不引入额外 UI 库或设计系统框架。
- 不使用 CSS Modules 或 styled-components。
- 不修改 `server/`（仅健康检查，无业务逻辑）。
- 不引入真实支付、后端 API 或第三方追踪脚本。
- 不把演示结算描述为真实支付。
