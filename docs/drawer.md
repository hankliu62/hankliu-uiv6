---
category: Components
type: 反馈
title: Drawer
subtitle: 抽屉
---

滑出抽屉。

## 代码示例

```tsx
import { Drawer, Button } from '@hankliu/hankliu-ui';
import { useState } from 'react';

export default () => {
  const [open, setOpen] = useState(false);
  
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open</Button>
      <Drawer
        open={open}
        title="Drawer Title"
        onClose={() => setOpen(false)}
      >
        <p>Some contents...</p>
      </Drawer>
    </>
  );
};
```

## API

### Drawer

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| afterOpenChange | 切换抽屉后的回调 | function(open) | - |
| autoFocus | 抽屉打开后自动聚焦 | boolean | true |
| bodyStyle | Drawer content 样式 | CSSProperties | - |
| closable | 是否显示关闭按钮 | boolean | true |
| closeIcon | 自定义关闭图标 | ReactNode | - |
| destroyOnClose | 关闭后销毁子元素 | boolean | false |
| forceRender | 预渲染抽屉 | boolean | false |
| getContainer | 指定 Drawer 挂载的节点 | HTMLElement \| string \| false | body |
| height | 高度，在 placement 为 top 或 bottom 时使用 | string \| number | 256 |
| keyboard | 是否支持 ESC 关闭 | boolean | true |
| mask | 是否显示遮罩 | boolean | true |
| maskClosable | 点击遮罩关闭 | boolean | true |
| onClose | 关闭回调 | function(e) | - |
| open | 抽屉是否可见 | boolean | false |
| placement | 抽屉位置 | left \| right \| top \| bottom | right |
| push | 控制是否push | boolean \| { distance: string \| number } | - |
| style | 样式 | CSSProperties | - |
| title | 标题 | ReactNode | - |
| width | 宽度 | string \| number | 256 |
| zIndex | 设置 Drawer 的 z-index | number | 1000 |
