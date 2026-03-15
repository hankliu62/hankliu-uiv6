---
category: Components
type: 数据展示
title: Card
subtitle: 卡片
---

卡片容器。

## 代码示例

```tsx
import { Card } from '@hankliu/hankliu-ui';

export default () => (
  <Card title="Card Title" extra={<a href="#">More</a>}>
    <p>Card content</p>
  </Card>
);
```

## API

### Card

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| actions | 卡片操作组，位置在卡片底部 | ReactNode[] | - |
| activeTabKey | 当前激活的 tab key | string | - |
| bordered | 是否有边框 | boolean | true |
| cover | 卡片封面 | ReactNode | - |
| defaultActiveTabKey | 初始化选中 tab 的 key | string | - |
| extra | 卡片右上角的操作区域 | ReactNode | - |
| hoverable | 鼠标移过是否可提起 | boolean | false |
| loading | 加载中的卡片 | boolean | false |
| size | 卡片的尺寸 | default \| small | default |
| tabBarExtraContent | tab bar 上额外的元素 | ReactNode | - |
| tabs | tab 标题列表 | { key: string, tab: ReactNode }[] | - |
| title | 卡片标题 | ReactNode | - |
| onTabChange | 切换 tab 的回调 | function(key) | - |
