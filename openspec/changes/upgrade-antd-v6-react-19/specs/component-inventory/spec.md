# Component Inventory

## ADDED Requirements

### Requirement: Component Classification
系统 SHALL 能够区分 Ant Design 官方组件和项目自定义组件。

#### Scenario: Identifying Official Components
- **WHEN** 分析组件目录时
- **THEN** 系统 SHALL 能够对照 Ant Design v4/v6 官方组件列表进行匹配识别

#### Scenario: Identifying Custom Components
- **WHEN** 组件不在 Ant Design 官方组件列表中时
- **THEN** 系统 SHALL 将其标记为自定义组件

### Requirement: Component Documentation
系统 SHALL 为每个自定义组件生成文档标记，包含组件类型说明。

#### Scenario: Custom Component Tagging
- **WHEN** 识别到自定义组件时
- **THEN** 系统 SHALL 在组件文档中添加"自定义组件"标记

#### Scenario:二次封装组件 Tagging
- **WHEN** 识别到基于 antd 组件的二次封装组件时
- **THEN** 系统 SHALL 在组件文档中添加"二次封装"标记和基础组件说明

### Requirement: Component Inventory Report
系统 SHALL 生成完整的组件清单报告。

#### Scenario: Generating Inventory Report
- **WHEN** 完成组件分析后
- **THEN** 系统 SHALL 生成包含以下信息的报告：
  - 官方组件数量
  - 自定义组件数量
  - 二次封装组件数量
  - 每个组件的名称、路径、类型
