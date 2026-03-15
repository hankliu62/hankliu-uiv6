---
category: Components
type: 导航
title: Menu
subtitle: 菜单
---

导航菜单。

## 代码示例

```tsx
import { Menu } from '@hankliu/hankliu-ui';

export default () => (
  <Menu
    items={[
      { key: '1', label: 'Item 1' },
      { key: '2', label: 'Item 2' },
    ]}
  />
);
```

## API

### Menu

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| defaultOpenKeys | 初始展开的 SubMenu key | string[] | - |
| defaultSelectedKeys | 初始选中的菜单项 key | string[] | - |
| expandIcon | 自定义展开图标 | ReactNode | - |
| forceSubMenuRender | 渲染子菜单 | boolean | true |
| inlineCollapsed | 内联菜单收起状态 | boolean | - |
| inlineIndent | 内联菜单缩进宽度 | number | 24 |
| items | 菜单项配置 | MenuItemType[] | - |
| mode | 菜单模式 | vertical \| horizontal \| inline | vertical |
| multiple | 是否允许多选 | boolean | false |
| openKeys | 当前展开的 SubMenu key | string[] | - |
| selectedKeys | 当前选中的菜单项 key | string[] | - |
| style | 样式 | CSSProperties | - |
| subMenuCloseDelay | 离开 SubMenu 后关闭的延迟 | number | 0.1 |
| subMenuOpenDelay | 进入 SubMenu 后开启的延迟 | number | 0 |
| theme | 主题色 | light \| dark | light |
| onClick | 点击回调 | function({ key, keyPath, item, domEvent }) | - |
