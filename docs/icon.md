---
category: Components
type: 通用
title: Icon
subtitle: 图标
---

语义化的矢量图标。

## 代码示例

```tsx
import { Icon } from '@hankliu/hankliu-ui';
import { HomeOutlined, SettingOutlined } from '@hankliu/icons';

export default () => (
  <div>
    <Icon type="home" />
    <Icon type={<HomeOutlined />} />
    <Icon type={<SettingOutlined />} />
  </div>
);
```

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| type | 图标类型 | string \| ReactNode | - |
| spin | 是否旋转 | boolean | false |
| rotate | 旋转角度 | number | - |
| style | 设置图标的样式 | CSSProperties | - |
