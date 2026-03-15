## Why

当前组件库文档使用 bisheng 构建，已停止维护。需要将组件文档迁移到 dumi，以获得更好的开发体验和长期维护支持。dumi 是目前社区活跃的 React 组件文档生成工具。

## What Changes

- 创建 dumi 格式的组件文档
- 修复组件导出兼容性问题
- 配置 dumi 导航和侧边栏
- 保留现有文档内容，逐步迁移

## Capabilities

### New Capabilities

- `dumi-docs-migration`: 将现有组件文档迁移到 dumi 格式

### Modified Capabilities

- 无

## Impact

- docs/ 目录下的文档文件
- .dumirc.ts 配置文件
- 组件导出兼容性修复
