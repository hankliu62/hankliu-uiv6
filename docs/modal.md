---
category: Components
type: 反馈
title: Modal
subtitle: 对话框
---

对话框。

## 代码示例

```tsx
import { Modal, Button } from '@hankliu/hankliu-ui';
import { useState } from 'react';

export default () => {
  const [open, setOpen] = useState(false);
  
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <Modal
        open={open}
        title="Modal Title"
        onCancel={() => setOpen(false)}
        onOk={() => setOpen(false)}
      >
        <p>Some contents...</p>
      </Modal>
    </>
  );
};
```

## API

### Modal

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| afterClose | Modal 完全关闭后的回调 | function | - |
| autoFocusButton | 自动聚焦的按钮 | null \| okButton \| cancelButton | okButton |
| bodyStyle | Modal body 样式 | CSSProperties | - |
| cancelButtonProps | cancel 按钮 props | ButtonProps | - |
| cancelText | 取消按钮文字 | ReactNode | 取消 |
| centered | 居中显示 | boolean | false |
| closable | 是否显示右上角关闭按钮 | boolean | true |
| closeIcon | 自定义关闭图标 | ReactNode | - |
| confirmLoading | 确认按钮加载状态 | boolean | false |
| destroyOnClose | 关闭时销毁子元素 | boolean | false |
| focusTriggerAfterClose | 关闭后是否聚焦触发元素 | boolean | true |
| footer | 底部内容 | ReactNode | 确定取消按钮 |
| forceRender | 强制渲染 Modal | boolean | false |
| getContainer | 指定 Modal 挂载的 HTML 节点 | HTMLElement \| false | body |
| mask | 是否显示遮罩 | boolean | true |
| maskClosable | 点击遮罩关闭 | boolean | true |
| maskStyle | 遮罩样式 | CSSProperties | - |
| okButtonProps | ok 按钮 props | ButtonProps | - |
| okText | 确认按钮文字 | ReactNode | 确定 |
| okType | 确认按钮类型 | primary \| danger \| default | primary |
| onCancel | 取消回调 | function(e) | - |
| onOk | 点击确认回调 | function(e) | - |
| open | 对话框是否可见 | boolean | false |
| style | 可用于设置浮层的样式 | CSSProperties | - |
| title | 标题 | ReactNode | - |
| width | 宽度 | string \| number | 520 |
| wrapClassName | 浮层类名 | string | - |
| zIndex | 设置 Modal 的 z-index | number | 1000 |

### Modal.method()

- `Modal.confirm(config)`
- `Modal.info(config)`
- `Modal.success(config)`
- `Modal.error(config)`
- `Modal.warning(config)`
- `Modal.warn(config)`
