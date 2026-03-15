# Proposal: 升级 Ant Design 到 v6 和 React 到 v19

## Why

随着 Ant Design v6 和 React 19 的发布，带来了许多新特性和性能优化。当前项目使用的是 Ant Design v4 和较旧版本的 React，存在以下问题：
1. 无法使用 antd v6 的新特性和改进
2. React 旧版本缺乏最新的性能和开发体验优化
3. 依赖安全风险和维护问题

现在进行升级是最佳时机，可以获得更好的开发体验和长期支持。

## What Changes

### 核心升级 (已完成)
- ~~升级 Ant Design: 从 v4.x 升级到 v6.x 最新版本~~ → ✅ 已完成 (当前版本: 6.3.2)
- ~~升级 React: 从当前版本升级到 v19.x 最新版本~~ → ✅ 已完成 (当前版本: 19.0.0)
- ~~升级相关依赖~~ → ✅ 已完成

### 组件迁移
- **分析自定义组件**: 对比 antd v4 组件库，识别项目中不存在于 antd v4 的自定义组件
- **标记自定义组件**: 为自定义组件添加文档标记，便于后续维护和识别
- **迁移自定义组件**: 将自定义组件迁移到兼容 antd v6 和 React 19 的版本

### 文档网站
- **评估并替换构建工具**: bisheng → dumi (已在 devDependencies 中添加 dumi: ^2.4.23)
- **保留现有风格**: 保持当前文档网站的页面结构和设计风格
- **更新组件文档**: 更新组件的使用方式和 API 文档

### Breaking Changes
- **Ant Design v6 Breaking Changes**: 需要处理 antd v6 中的破坏性变更，包括：
  - CSS-in-JS 方案变更
  - API 调整和移除
  - 组件行为变化
- **React 19 Breaking Changes**: 需要处理 React 19 中的破坏性变更，包括：
  - Hooks 规则变化
  - SSR 相关 API 变更
  - 新的 React 特性适配

## Capabilities

### New Capabilities
- `component-inventory`: 建立完整的组件清单，区分 antd 官方组件和自定义组件
- `upgrade-checklist`: 创建升级检查清单，确保所有必要步骤都被执行
- `migration-guide`: 生成组件迁移指南，记录自定义组件的迁移过程

### Modified Capabilities
- `ui-component-library`: UI 组件库需要适配 antd v6 和 React 19 的新 API 和行为
- `documentation-site`: 文档网站需要更新组件使用示例和 API 文档

## Impact

### 代码影响
- `src/components/`: 所有组件需要更新以兼容新版本
- `src/`: 业务代码可能需要调整以适应 React 19 和 antd v6 的变化

### 依赖影响
- `package.json`: 需要更新 antd、react、react-dom 等核心依赖版本
- 可能需要添加或移除某些辅助依赖

### 系统影响
- 文档网站构建流程可能需要调整
- 开发环境配置可能需要更新
- CI/CD 流程可能需要适配新的依赖版本
