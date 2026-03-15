---
category: Components
type: 数据展示
title: Table
subtitle: 表格
---

展示行列数据。

## 代码示例

```tsx
import { Table } from '@hankliu/hankliu-ui';

const columns = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Age', dataIndex: 'age', key: 'age' },
];

const data = [
  { key: '1', name: 'John Brown', age: 32 },
  { key: '2', name: 'Jim Green', age: 42 },
];

export default () => <Table columns={columns} dataSource={data} />;
```

## API

### Table

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| bordered | 是否显示边框 | boolean | false |
| columns | 表格列配置 | ColumnType[] | - |
| dataSource | 数据源 | object[] | - |
| defaultExpandAllRows | 默认展开所有行 | boolean | false |
| expandedRowKeys | 展开行的 keys | string[] | - |
| expandable | 展开行配置 | expandable | - |
| footer | 表格尾部 | function(currentPageData) | - |
| loading | 加载状态 | boolean \| object | false |
| pagination | 分页配置 | object | - |
| rowKey | 行的 key | string \| function(record):string | key |
| rowSelection | 行选择配置 | object | - |
| scroll | 表格滚动配置 | object | - |
| showHeader | 是否显示表头 | boolean | true |
| size | 表格大小 | large \| middle \| small | default |
| summary | 总结栏 | function | - |

### ColumnType

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| align | 对齐方式 | left \| center \| right |
| dataIndex | 列数据在数据项中对应的路径 | string |
| defaultSortOrder | 默认排序顺序 | ascend \| descend |
| ellipsis | 单元格省略 | boolean \| object |
| filterDropdown | 自定义过滤菜单 | ReactNode |
| filterMultiple | 是否多选过滤 | boolean |
| filters | 表头的筛选菜单项 | object[] |
| fixed | 固定列 | left \| right |
| render | 生成复杂数据的渲染函数 | function(text, record, index) |
| sorter | 排序函数 | boolean \| function |
| title | 列标题 | ReactNode |
| width | 列宽度 | string \| number |
