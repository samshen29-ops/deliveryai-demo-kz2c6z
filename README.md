# Maison Élan — Silk Scarf Storefront

一个以真丝方巾为主题的双语国际独立站概念项目。品牌设定为往返于巴黎与科莫之间的虚构 maison：巴黎手绘、科莫印制、意大利手工卷边。

站点以 React SPA 形式交付，所有商品、内容、购物袋、心愿单、搜索与结算流程均在浏览器中完整运行，可直接静态部署到 GitHub Pages。

> 这是概念独立站，不是真实运营商店。结算为前端演示流程，不会产生扣款或发货。

## 页面与功能

- 品牌首页：编辑式主视觉、精选系列、工坊故事、系列入口、系结指南、手记与订阅
- 商店：全系列、按系列筛选、价格/新品排序、快速加购、心愿单
- 商品详情：三种查看方式、配色切换、数量选择、作品故事、工艺细节、养护与配送说明
- 工坊：品牌故事、制作流程、工艺数字与材质理念
- 手记：文章列表与完整文章详情、引语、下一篇
- 客户服务：真丝养护、配送、退换、联系与 FAQ
- 购物袋：数量调整、免邮进度、订单摘要
- 结算：地址与配送方式、表单校验、演示订单确认、购物袋清空
- 全站搜索、心愿单、中英文切换（价格随语言切换 USD / CNY）、移动端菜单
- 响应式布局、键盘焦点、ARIA、`prefers-reduced-motion`、结构化数据与按页 SEO
- 隐私政策与使用条款页面

## 技术栈

- React 18 + TypeScript
- Vite 6
- Tailwind CSS 3.4
- Radix UI Dialog（搜索、购物袋、移动菜单）
- lucide-react
- i18next / react-i18next（中 / 英）
- Playwright（E2E）

状态使用 React Context + `useReducer` 之外的轻量 `useState` 管理；商品与内容为静态数据。无后端 API。

## 本地开发

```bash
npm install
npm run dev
```

默认访问 `http://localhost:5173`。

## 常用命令

```bash
npm run dev      # 本地开发
npm run lint     # ESLint，零警告
npm run build    # tsc -b && vite build，输出到 dist/
npx playwright test
```

## 路由

使用 hash 路由以兼容 GitHub Pages 子路径部署：

| 地址 | 页面 |
| --- | --- |
| `#/` | 首页 |
| `#/shop` | 商店，可用 `?collection=new/signature/limited/bestseller` 筛选 |
| `#/products/:slug` | 商品详情 |
| `#/atelier` | 工坊 |
| `#/journal` | 手记列表 |
| `#/journal/:slug` | 文章详情 |
| `#/wishlist` | 心愿单 |
| `#/cart` | 购物袋 |
| `#/checkout` | 结算 |
| `#/order/:id` | 订单确认 |
| `#/care` | 客户服务 |
| `#/privacy` / `#/terms` | 隐私政策 / 使用条款 |

## 目录结构

```text
src/
├── components/          # 布局、商品卡、丝巾 SVG、抽屉、搜索等
├── data/                # 商品与手记内容（中英双语）
├── hooks/               # 路由、语言、SEO、购物袋 hooks
├── lib/                 # 金额、存储、购物袋与订单工具
├── pages/               # 页面级组件
├── state/               # CartProvider 与 Context
├── assets/fonts/        # 自托管 Cormorant Garamond / Manrope
├── i18n.ts              # UI 文案（中 / 英）
├── index.css            # 字体、基础样式、纹理、动效
└── App.tsx              # 路由分发与全局抽屉
public/images/           # 本地化摄影素材
public/og-image.jpg      # 社交分享图
```

## 内容维护

- 商品：`src/data/products.ts`，每个商品包含双语名称、故事、配色、图案、价格与图片。
- 手记：`src/data/journal.ts`。
- 界面文案：`src/i18n.ts` 的 `en` / `zh` 两处需同步。
- 丝巾图案：`src/components/ScarfArt.tsx`，使用可复用的 SVG 图案与配色板生成商品视觉。
- `localStorage` key：`i18nextLng`、`maison-elan-cart`、`maison-elan-wishlist`、`maison-elan-last-order`、`maison-elan-newsletter`；全部通过 `try/catch` 降级。

## 部署

`vite.config.ts` 使用 `base: './'`。所有站内图片、字体与资源引用均使用相对路径，可直接部署到 GitHub Pages 项目子路径。

## 素材说明

摄影素材来自 [Pexels](https://www.pexels.com/license/)，并已本地化为 WebP。商品、品牌、人物故事与图案均为虚构创作。字体为 Cormorant Garamond 与 Manrope，采用 SIL Open Font License。
