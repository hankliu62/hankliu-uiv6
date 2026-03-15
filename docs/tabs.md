---
category: Components
type: 导航
title: Tabs
subtitle: 标签页
---

选项卡切换组件。

## 代码示例

```tsx
import { Tabs } from '@hankliu/hankliu-ui';

export default () => (
  <Tabs
    items={[
      { key: '1', label: 'Tab 1', children: 'Content 1' },
      { key: '2', label: 'Tab 2', children: 'Content 2' },
    ]}
  />
);
```

## API

### Tabs

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| activeKey | 当前激活 tab 的 key | string | - |
| defaultActiveKey | 初始化选中 tab 的 key | string | - |
| animated | 是否使用动画切换 | boolean \| { inkBar: boolean, tabPane: boolean } | true |
| hideAdd | 是否隐藏新增按钮 | boolean | false |
| items | tab 内容配置 | TabPaneType[] | - |
| size | 尺寸 | large \| small \| default | default |
| tabBarExtraContent | tab bar 上额外的内容 | ReactNode | - |
| tabPosition | tab 位置 | top \| right \| bottom \| left | top |
| type | 风格类型 | line \| card \| editable-card | line |
| onChange | 切换 tab 回调 | function(activeKey) | - |
