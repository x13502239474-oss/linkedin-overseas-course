# LinkedIn 海外 B2B 运营、投放与精准获客实战学习 PWA

基于原始文件《07_LinkedIn海外高客单B2B精准获客实战手册.docx》（四阶段 · 八大核心章节 · 2 个 90 天实盘案例）打造的零基础交互式学习 PWA。

- **在线访问（GitHub Pages）**：https://x13502239474-oss.github.io/linkedin-overseas-course/
- **技术栈**：React 18 + TypeScript + Vite 6 + Tailwind CSS v4 + `vite-plugin-pwa` (Workbox 离线缓存)

---

## 一、本地运行与构建

```bash
# 1. 安装依赖
npm install

# 2. 生成 PWA 图标（已预生成于 public/，如需重新生成可执行）
node scripts/generate-icons.mjs

# 3. 本地开发预览
npm run dev

# 4. 生产类型检查与打包构建
npm run build
npm run preview
```

---

## 二、PWA 安装方法

1. **iPhone（Safari 浏览器）**：
   - 使用 Safari 打开线上网址；
   - 点击底部中央「分享」图标（方框带向上箭头）；
   - 下滑点击「添加到主屏幕」，即可作为独立全屏 App 运行并在首次加载后离线阅读全部课程。
2. **Windows 桌面（Chrome / Edge）**：
   - 打开线上网址；
   - 点击地址栏右侧「安装应用 / Install」图标（或浏览器菜单 → 应用 → 将此站点作为应用安装）。

---

## 三、课程内容文件组织与后续修改指南

课程内容与界面组件完全解耦，均集中在 `src/data/` 目录下：

| 文件路径 | 职责与修改说明 |
| --- | --- |
| `src/data/courseMeta.ts` | 课程封面定位、适用对象、客单价说明与学习目标 |
| `src/data/stages.ts` | 四阶段架构与章节映射关系 |
| `src/data/chapters/ch01.ts` ~ `ch08.ts` | 第 1–8 章正文、表格、9 要素实操步骤与 2025/2026 规则更新标注 |
| `src/data/glossary.ts` | 专业术语库（含 6 维零基础解释与首次出现位置链接） |
| `src/data/templates.ts` | 英文邀请函、四步 Give First DM、布尔公式、广告文案与 RFQ 话术 |
| `src/data/metrics.ts` | 客单价三档模型、10 项核心指标精讲与第 7.1 节诊断矩阵 |
| `src/data/cases.ts` | 案例 A（苏州 CNC）与案例 B（深圳光伏储能）阶段数据、图表数据与 12 维拆解 |
| `src/data/checklist.ts` | 9 大分组实战执行自检清单 |

修改任意数据文件后，运行 `npm run build` 检查类型并重新打包部署至 `gh-pages` 分支即可；PWA Service Worker 已启用 `autoUpdate` + `cleanupOutdatedCaches`，用户刷新即可获取最新版本。
