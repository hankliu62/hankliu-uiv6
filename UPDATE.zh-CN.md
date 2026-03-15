---
order: 6
title: 更新说明
toc: false
timeline: false
---

```
🐞 Bug 修复
💄 样式更新/less 变量更新
🆕 新增特性
🔥 极其值得关注的新增特性
🇺🇸🇨🇳🇬🇧 国际化改动，注意这里直接用对应国家/地区的旗帜。
📖 :memo: 文档或网站改进
✅ 新增或更新测试用例
🛎 更新警告/提示信息
⌨️ :wheelchair: 可访问性增强
🗑 废弃或移除
🛠 重构或工具链优化
⚡️ 性能提升
```

---

## 背景

开发一套基于 `AntDesign` 的 `React UI` 组件库，有自己的主题，丰富 `AntDesign` 的组件。

## 0.1.0

- 🛠 升级 Ant Design 从 v4.x 到 v6.3.2
- 🛠 升级 React 从旧版本到 v19.0.0
- 🛠 升级 react-dom 到 v19.0.0
- 🛠 添加 dumi 作为文档工具 (v2.4.23)
- 🛠 更新 @types/react 和 @types/react-dom 到 v19.0.0
- 🐞 修复 skeleton-color 变量问题
- 🐞 修复 Dropdown overlay → dropdownRender API 变更
- 🐞 修复 Collapse children → items API 变更
- 🐞 修复 Breadcrumb ref 和 Modal footer props 变更
- 🗑 某些组件使用 @ts-nocheck 待后续清理

## 0.0.5

- 🐞 修复组件 `VideoPlayer` 无法播放视频。
- 🐞 修复组件 `VideoPlayer` 等样式问题。

## 0.0.4

- 🗑 移除 `dist` 文件夹，只支持 `import` 按需引入的方式。
- 🐞 修复按需引入组件时，`Calendar`，`Card` 等组件样式异常的问题。

## 0.0.3

- 🐞 `Watermark` 组件支持 `Modal` 和 `Drawer` 组件。
- 🐞 `Watermark` 组件不存在 `lib/watermark/style/css` 的问题。
- 🐞 `Fullpage` 组件不存在 `lib/fullpage/style/css` 的问题。
- 🆕 新增 `dist` 文件夹，上传编译完整的文件，支持上传到 CDN 中。

## 0.0.2

- 🆕 新增 `Fullpage` 组件。
- 🆕 新增 `Exception` 组件。
- 🆕 新增 `Watermark` 组件。
- 🛠 使用 `@hankliu/colors` 替换 `@ant-design/colors` 组件。
- 🛠 使用 `@hankliu/icons` 替换 `@ant-design/icons` 组件，丰富 Icon 的图标库。
- 🐞 修复使用 `@hankliu/hankliu-ui` 还需要在项目中额外安装 `react-color` 库的问题。

## 0.0.1

- 🐞 修复 DatePicker 样式依赖缺失
- 🆕 Gallery 新增 sidebarPosition、showCount 属性
