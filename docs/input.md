---
category: Components
type: 表单
title: Input
subtitle: 输入框
---

通过鼠标或键盘输入内容，是最基础的表单域的包装。

## 代码示例

```tsx
import { Input } from '@hankliu/hankliu-ui';

export default () => (
  <div>
    <Input placeholder="Basic usage" />
    <Input prefix="$" suffix="RMB" />
    <Input.Password placeholder="Password" />
  </div>
);
```

## API

### Input

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| addonAfter | 带标签的 input，设置后置标签 | ReactNode | - |
| addonBefore | 带标签的 input，设置前置标签 | ReactNode | - |
| allowClear | 可以点击清除图标删除内容 | boolean | false |
| bordered | 是否有边框 | boolean | true |
| defaultValue | 输入框默认内容 | string | - |
| disabled | 禁用 | boolean | false |
| id | 输入框 id | string | - |
| maxLength | 最大长度 | number | - |
| prefix | 带有前缀图标的 input | ReactNode | - |
| size | 控件大小 | large \| middle \| small | - |
| suffix | 带有后缀图标的 input | ReactNode | - |
| type | input 原生 type 属性 | string | text |
| value | 输入框内容 | string | - |
| onChange | 输入框内容变化时的回调 | function(e) | - |

### Input.TextArea

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| autoSize | 自适应内容高度 | boolean \| object | false |
| rows | 行数 | number | 4 |
| maxLength | 最大长度 | number | - |
