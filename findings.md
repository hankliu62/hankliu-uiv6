# 升级研究发现

## 组件分类详情

### Antd v4 原生组件（约50个）
直接升级，更新 API 即可。

### hl- 前缀组件（9个）
| 组件 | 文件 | 说明 |
|------|------|------|
| HlCarousel | components/hl-carousel | 轮播 |
| HlImage | components/hl-image | 图片 |
| HlModal | components/hl-modal | 对话框 |
| HlPopover | components/hl-popover | 气泡卡片 |
| HlSelect | components/hl-select | 选择器 |
| HlSpin | components/hl-spin | 加载 |
| HlTag | components/hl-tag | 标签 |
| HlTable | components/hl-table | 表格 |
| HlTreeSelect | components/hl-tree-select | 树选择 |

### 完全自定义组件（30+个）
| 组件 | 类型 | 依赖 |
|------|------|------|
| VideoPlayer | 业务核心 | video.js 等 |
| AudioPlayer | 业务核心 | - |
| Gallery | 业务核心 | - |
| ImageCropper | 业务核心 | cropperjs |
| Captcha | 业务核心 | - |
| FileSelect | 业务核心 | - |
| ColorPicker | 业务核心 | react-color |
| AngleInput | 表单增强 | - |
| InputPhone | 表单增强 | - |
| TagInput | 表单增强 | - |
| EditableText | 表单增强 | - |
| SimpleTreeSelect | 表单增强 | - |
| SimpleMenuSelect | 表单增强 | - |
| SimpleMonthPicker | 表单增强 | - |
| CategoryTreeSelect | 表单增强 | - |
| Marquee | 展示 | react-fast-marquee |
| PullToRefresh | 展示 | react-pull-to-refresh |
| ScrollContainer | 展示 | - |
| VirtualList | 展示 | react-window |
| Responsive | 展示 | - |
| Watermark | 展示 | **可移除，用 antd 6** |
| Exception | 展示 | - |
| Clipboard | 展示 | copy-to-clipboard |
| DropSelect | 展示 | - |
| CheckList | 展示 | - |
| CardSprite | 展示 | - |
| Fullpage | 展示 | @hankliu/rc-fullpage |
| TooltipText | 展示 | - |
| LoadMore | 展示 | - |

---

## 依赖版本建议

### 核心依赖
```json
{
  "react": "^19.0.0",
  "react-dom": "^19.0.0",
  "antd": "^6.0.0",
  "typescript": "^5.4.0",
  "dayjs": "^1.11.0"
}
```

### 需移除
- moment（已改用 dayjs）
- draft-js（如不使用可移除）

### 需更新
- father-build: 检查最新版本
- bisheng: 检查兼容性

---

## antd 6 主要 Breaking Changes

### Form
- `onValuesChange` → 行为可能有变化

### Table
- rowSelection API 变化
- filter 行为变化

### Select
- dropdownRender → dropdownMenu

### 其他
- 废弃 API 清理
- CSS-in-JS 方案变化

---

## 文档系统选项

### Option 1: 保持 bisheng
- 优点: 保持现有结构
- 缺点: 可能不兼容新版本

### Option 2: 迁移到 dumi
- 优点: 更现代，更轻量
- 缺点: 需要重新配置

### Option 3: 纯静态页面
- 优点: 最简单
- 缺点: 失去实时预览能力

**建议**: 先尝试 bisheng，不行再迁移 dumi
