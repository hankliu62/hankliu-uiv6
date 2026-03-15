---
category: Components
type: 导航
title: Pagination
subtitle: 分页
---

分页组件。

## 代码示例

```tsx
import { Pagination } from '@hankliu/hankliu-ui';

export default () => <Pagination total={100} />;
```

## API

### Pagination

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| current | 当前页码 | number | - |
| defaultCurrent | 默认当前页码 | number | 1 |
| defaultPageSize | 默认每页条数 | number | 10 |
| disabled | 禁用分页 | boolean | false |
| hideOnSinglePage | 只有一页时隐藏 | boolean | false |
| itemRender | 自定义页码渲染 | function(page, type, originalElement) | - |
| pageSize | 每页条数 | number | - |
| pageSizeOptions | 指定每页可以显示多少条 | string[] | ['10', '20', '50', '100'] |
| showLessItems | 显示较少的页码 | boolean | false |
| showQuickJumper | 显示快速跳转 | boolean \| { goButton: ReactNode } | false |
| showSizeChanger | 显示改变每页数量 | boolean | false |
| showTotal | 显示总数 | function(total, range) | - |
| simple | 简洁模式 | boolean | - |
| total | 数据总数 | number | 0 |
| onChange | 页码改变回调 | function(page, pageSize) | - |
| onShowSizeChange | 每页数量改变回调 | function(current, size) | - |
