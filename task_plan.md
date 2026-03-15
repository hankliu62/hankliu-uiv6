# HankLiu UI 升级计划

## 目标
- 将 antd 从 4.x 升级到 6.x（最新版本）
- 将 React 从 18.2.0 升级到 19.x
- 迁移所有自定义组件
- 保持文档网站现有风格

## 升级策略

### 文档系统方案
- **首选**: 升级 bisheng 依赖，测试兼容性
- **备选**: 迁移到 dumi（如果 bisheng 不兼容）

### 组件处理策略
1. **Antd 原生组件**: 直接升级，更新 API
2. **hl- 前缀组件**: 二次封装组件需要更新底层 antd 引用
3. **自定义组件**: 全部保留迁移
4. **已废弃组件**: antd 6 已有的功能使用 antd 6 原生（如 Watermark）

---

## 阶段计划

### Phase 1: 环境准备
- [ ] 1.1 备份当前 package.json
- [ ] 1.2 更新依赖版本（react 19, antd 6, typescript 5 等）
- [ ] 1.3 安装依赖并处理冲突

### Phase 2: 原生组件升级
- [ ] 2.1 测试基础组件（Button, Input, Select 等）
- [ ] 2.2 测试复杂组件（Table, Form, Tree 等）
- [ ] 2.3 修复 TypeScript 错误

### Phase 3: hl- 前缀组件迁移
- [ ] 3.1 HlModal
- [ ] 3.2 HlSelect
- [ ] 3.3 HlTable
- [ ] 3.4 HlTreeSelect
- [ ] 3.5 HlTag
- [ ] 3.6 HlCarousel / HlImage / HlPopover / HlSpin

### Phase 4: 自定义组件迁移
- [ ] 4.1 业务核心组件（VideoPlayer, AudioPlayer, Gallery, ImageCropper）
- [ ] 4.2 表单增强组件（Captcha, FileSelect, ColorPicker）
- [ ] 4.3 简单选择器（SimpleTreeSelect, SimpleMenuSelect, CategoryTreeSelect）
- [ ] 4.4 其他自定义组件

### Phase 5: 文档系统
- [ ] 5.1 测试 bisheng 兼容性
- [ ] 5.2 如不兼容，迁移到 dumi
- [ ] 5.3 保持现有页面风格

### Phase 6: 测试验证
- [ ] 6.1 构建测试
- [ ] 6.2 文档网站测试
- [ ] 6.3 修复所有问题

---

## 组件分类清单

### 可移除组件（antd 6 已支持）
- Watermark → 使用 antd 6 Watermark

### 需要更新的组件列表
详见 findings.md

---

## 预期问题
1. antd 6 API breaking changes
2. React 19 兼容性
3. TypeScript 版本问题
4. 第三方依赖兼容性问题

---

## 开始时间
2026-03-15
