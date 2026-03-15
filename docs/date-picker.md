---
category: Components
type: 数据展示
title: DatePicker
subtitle: 日期选择框
---

日期选择器。

## 代码示例

```tsx
import { DatePicker } from '@hankliu/hankliu-ui';

export default () => <DatePicker />;
```

## API

### DatePicker

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| allowClear | 是否允许清除 | boolean | true |
| autoFocus | 自动获取焦点 | boolean | false |
| bordered | 是否有边框 | boolean | true |
| className | 类名 | string | - |
| dateRender | 自定义日期单元格 | function(currentDate, today) | - |
| disabled | 禁用 | boolean | false |
| disabledDate | 不可选择的日期 | function(currentDate) | - |
| format | 日期格式 | string | YYYY-MM-DD |
| getPopupContainer | 弹层挂载节点 | function(trigger) | body |
| inputReadOnly | 输入框只读 | boolean | false |
| locale | 本地化配置 | object | - |
| mode | 日期面板模式 | time \| date \| month \| year | - |
| open | 控制弹层显示 | boolean | - |
| placeholder | 输入框提示文字 | string \| string[] | - |
| popupClassName | 弹层类名 | string | - |
| showTime | 显示时间 | boolean \| object | false |
| size | 尺寸 | large \| small \| default | default |
| value | 当前日期 | moment | - |
| onChange | 选择日期回调 | function(date, dateString) | - |
| onOpenChange | 弹层打开/关闭回调 | function(open) | - |
