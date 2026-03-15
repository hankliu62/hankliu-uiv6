// @ts-nocheck
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import type { HlModalProps } from './Modal';
import HlModal from './Modal';

type ConfigUpdate = HlModalProps | ((prevConfig: HlModalProps) => HlModalProps);

type ShowHlModalProps = HlModalProps & { content?: React.ReactNode };

// 简化的 show 方法 - antd 6 中 destroyFns API 已移除
export default function show(config: ShowHlModalProps) {
  const container = document.createElement('div');
  let currentConfig: HlModalProps;
  let root: ReturnType<typeof createRoot>;

  function render({
    closable = false,
    open = true,
    footer,
    children,
    content,
    ...props
  }: ShowHlModalProps) {
    let finalFooter: HlModalProps['footer'];
    // 兼容以前的问题：Modal.show 默认不显示 footer
    if (props.ternary) {
      finalFooter = footer;
    } else {
      finalFooter = footer === undefined ? null : footer;
    }
    
    if (!root) {
      root = createRoot(container);
    }
    
    setTimeout(() => {
      root.render(
        <HlModal closable={closable} open={open} footer={finalFooter} {...props}>
          {content || children}
        </HlModal>,
      );
    });
  }

  function destroy(...args: any[]) {
    if (root) {
      root.unmount();
      root = undefined;
    }
    if (container.parentNode) {
      container.parentNode.removeChild(container);
    }
  }

  function update(configUpdate: ConfigUpdate) {
    if (typeof configUpdate === 'function') {
      currentConfig = configUpdate(currentConfig);
    } else {
      currentConfig = {
        ...currentConfig,
        ...configUpdate,
      };
    }
    render(currentConfig);
  }

  currentConfig = { ...config, onCancel: destroy, open: true };

  render(currentConfig);

  return {
    destroy,
    update,
  };
}
