---
category: Components
type: 表单
title: Select
subtitle: 选择器
---

下拉选择器。

## 代码示例

```tsx
import { Select } from '@hankliu/hankliu-ui';

const options = [
  { label: 'Option 1', value: '1' },
  { label: 'Option 2', value: '2' },
];

export default () => (
  <Select
    options={options}
    placeholder="Please select"
  />
);
```

## API

### Select

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| allowClear | 支持清除 | boolean | false |
| autoClearSearchValue | 是否在选中项后清空搜索框 | boolean | true |
| defaultValue | 默认选中的选项 | string \| string[] | - |
| disabled | 禁用 | boolean | false |
| labelInValue | 是否把每个选项的 label 包装到 value 中 | boolean | false |
| maxTagCount | 最多显示多少个 tag | number | - |
| mode | 设置 Select 的模式为多选或标签 | multiple \| tags | - |
| notFoundContent | 当下拉列表为空时显示的内容 | ReactNode | - |
| optionFilterProp | 搜索时过滤对应的 option 属性 | string | value |
| options | 选项数据源 | Option[] | [] |
| placeholder | 选择框默认文字 | string | - |
| showSearch | 是否支持搜索 | boolean | false |
| value | 指定选中的选项 | string \| string[] | - |
| onChange | 选中 option，或 input 的 value 变化时回调 | function(value, option) | - |
| onSearch | 搜索时回调 | function(value: string) | - |

### Option

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| label | 选项显示的文字 | ReactNode |
| value | 选项的值 | string |
| disabled | 禁用 | boolean |
