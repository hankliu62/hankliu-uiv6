// @ts-nocheck
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import type { HlModalProps } from './Modal';
import HlModal from './Modal';

type ConfigUpdate = HlModalProps | ((prevConfig: HlModalProps) => HlModalProps);

type ShowHlModalProps = HlModalProps & { content?: React.ReactNode };

// 简化的 show 方法 - antd 6 中 destroyFns API 已移除
export default function show(config: ShowHlModalProps) {
  const container = document.createDocumentFragment();
  let currentConfig: HlModalProps;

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
    setTimeout(() => {
      ReactDOM.render(
        <HlModal closable={closable} open={open} footer={finalFooter} {...props}>
          {content || children}
        </HlModal>,
        container,
      );
    });
  }

  function destroy(...args: any[]) {
    ReactDOM.unmountComponentAtNode(container);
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