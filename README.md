# prmpt — 归档系列落地页

[English](README.en.md)

滚动驱动的全屏时尚归档落地页，包含双视频 Hero、黑色画廊散点网格与 Outro 收尾动效。

## 技术栈

- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4
- GSAP 3.15 + ScrollTrigger
- Motion (Framer Motion) 12

## 快速开始

```bash
npm install
npm run dev
```

浏览器访问 `http://localhost:5173/`。

## 构建与预览

```bash
npm run build
npm run preview
```

## 部署到 GitHub Pages

仓库已配置 GitHub Actions，推送到 `master` 后会自动构建并发布。

### 首次启用（只需一次）

1. 打开仓库：**Settings → Pages**
2. **Source** 选择 **GitHub Actions**
3. 推送本次配置后，到 **Actions** 查看 Deploy 工作流是否成功
4. 访问地址：

```
https://sun1304784021.github.io/PROMPT/
```

### 本地手动构建

```bash
npm run build
```

产物在 `dist/`，`vite.config.ts` 中的 `base: '/PROMPT/'` 与仓库名一致。

## 页面结构

### Hero 阶段（首屏 100vh）

- 双视频背景：桌面端按光标 X 位置 scrub，带中心死区；触屏端交替自动播放
- 自定义光标（桌面端，`mix-blend-mode: exclusion`）
- Logo、说明文案、导航、产品信息分层入场
- 滚动时黑色面板从下方滑入覆盖视频

### Gallery 阶段

- 黑色面板内散点网格展示 10 张归档图片
- 卡片随滚动进入/离开视口时缩放
- 末尾白色遮罩淡入，「查看」按钮与页脚出现

## 可调节参数

| 文件 | 说明 |
|------|------|
| `src/config/motion.ts` | 入场动效、滚动缩放、视频死区、符号节流 |
| `src/config/assets.ts` | 视频与画廊图片 URL |
| `src/config/copy.ts` | 页面中文文案 |

### `motion.ts` 主要字段

- `MOTION`：入场时长、缓动曲线、各层延迟
- `SCROLL`：卡片进出缩放区间、Outro 进度分母
- `VIDEO`：光标死区最小像素与相对宽度比例
- `SYMBOL`：圆环符号随机切换节流（ms）

## 响应式断点

| 断点 | 宽度 |
|------|------|
| 移动端 | < 640px |
| 平板 | 640px – 1024px |
| 桌面 | ≥ 1024px |

## 项目结构

```
src/
├── components/     # UI 组件（Hero、Gallery、Outro）
├── config/         # 动效参数、资源、文案
├── hooks/          # 滚动驱动、视口检测
└── lib/            # 画廊布局算法
```

## 许可证

MIT
