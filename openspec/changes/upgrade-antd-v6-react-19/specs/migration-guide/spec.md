# Migration Guide

## ADDED Requirements

### Requirement: Custom Component Migration
系统 SHALL 为自定义组件提供迁移指南。

#### Scenario: Component Compatibility Analysis
- **WHEN** 迁移自定义组件时
- **THEN** 迁移指南 SHALL 包含：
  - 组件依赖的 antd API 列表
  - 需要更新的 API 调用
  - 样式方案适配说明

#### Scenario: New API Adaptation
- **WHEN** 组件使用已移除或更改的 API 时
- **THEN** 迁移指南 SHALL 提供：
  - 新的替代 API
  - 代码修改示例
  - 迁移原因说明

### Requirement: Style Migration
系统 SHALL 提供样式迁移指南。

#### Scenario: CSS-in-JS Migration
- **WHEN** antd v6 更改 CSS 方案时
- **THEN** 迁移指南 SHALL 说明：
  - 如何使用新的样式 API
  - 样式变量映射表
  - 兼容性配置选项

#### Scenario: Theme Configuration Migration
- **WHEN** 主题配置有变更时
- **THEN** 迁移指南 SHALL 包含：
  - 新旧主题变量对照
  - 配置方式变更说明
  - 自定义主题适配方法

### Requirement: React 19 Migration
系统 SHALL 提供 React 19 迁移指南。

#### Scenario: Hooks Migration
- **WHEN** 组件使用 React Hooks 时
- **THEN** 迁移指南 SHALL 说明：
  - Hooks 规则变化
  - 新的 Hooks API（如有）
  - 类型定义更新

#### Scenario: Deprecated API Migration
- **WHEN** 代码使用已弃用的 API 时
- **THEN** 迁移指南 SHALL 提供：
  - 弃用 API 列表
  - 替代方案
  - 迁移代码示例

### Requirement: Documentation Update Guide
系统 SHALL 提供文档更新指南。

#### Scenario: API Documentation Update
- **WHEN** 更新组件 API 时
- **THEN** 迁移指南 SHALL 说明：
  - 需要更新的文档字段
  - 示例代码更新要求
  - 版本标注要求

#### Scenario: Migration Notes
- **WHEN** 完成组件迁移后
- **THEN** 迁移指南 SHALL 建议记录：
  - 迁移过程中发现的问题
  - 解决方案和变通方法
  - 后续优化建议
