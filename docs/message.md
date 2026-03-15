---
category: Components
type: 反馈
title: Message
subtitle: 全局提示
---

全局展示操作反馈信息。

## 代码示例

```tsx
import { Button, Message } from '@hankliu/hankliu-ui';

export default () => (
  <div>
    <Button onClick={() => Message.success('Success!')}>Success</Button>
    <Button onClick={() => Message.error('Error!')}>Error</Button>
    <Button onClick={() => Message.info('Info')}>Info</Button>
    <Button onClick={() => Message.warning('Warning')}>Warning</Button>
  </div>
);
```

## API

### Message

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| content | 提示内容 | ReactNode | - |
| duration | 显示时间(毫秒)，设为 0 则不自动关闭 | number | 3000 |
| onClose | 关闭时回调 | function | - |

### Message.method()

- `Message.success(content, duration, onClose)`
- `Message.error(content, duration, onClose)`
- `Message.info(content, duration, onClose)`
- `Message.warning(content, duration, onClose)`
- `Message.warn(content, duration, onClose)`
- `Message.loading(content, duration, onClose)`

### Config

- `Message.config(options)` - 全局配置
