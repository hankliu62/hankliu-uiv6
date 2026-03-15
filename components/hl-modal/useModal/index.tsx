import * as React from 'react';
import { Modal } from 'antd';
import type { ModalFuncProps } from 'antd/es/modal';

// 简化版 useModal - antd 6 中内部 API 已变化
export default function useModal() {
  const [fns] = React.useState(() => ({
    info: (config: ModalFuncProps) => Modal.info(config),
    success: (config: ModalFuncProps) => Modal.success(config),
    error: (config: ModalFuncProps) => Modal.error(config),
    warning: (config: ModalFuncProps) => Modal.warning(config),
    confirm: (config: ModalFuncProps) => Modal.confirm(config),
  }));

  return [fns, null];
}