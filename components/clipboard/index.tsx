import React from 'react';
import copy from 'copy-to-clipboard';
import Message from '../message';

export interface ClipboardProps {
  tag: string;
  text: string | Function;
  onSuccess: Function;
  children: React.ReactElement;
  options?: {
    debug?: boolean;
    message?: string;
    format?: string; // MIME type
  };
}

class HlClipboard extends React.Component<ClipboardProps, any> {
  static defaultProps = {
    tag: 'span',
    text: '',
    onSuccess() {
      Message.success('已将内容复制到剪贴板');
    },
    options: {},
  };

  clipboard: any;

  onClick = (event: React.MouseEvent) => {
    const { children, text, onSuccess, options } = this.props;
    const elem = React.Children.only(children);
    const copyText = typeof text === 'function' ? text() : text;
    const result = copy(copyText, options);

    if (onSuccess) {
      onSuccess(copyText, result);
    }

    // 使用 any 类型来避免类型错误
    if (elem?.props && typeof (elem.props as any).onClick === 'function') {
      (elem.props as any).onClick(event);
    }
  };

  render() {
    const { children, tag } = this.props;

    return React.createElement(tag, { onClick: this.onClick }, children);
  }
}

export default Object.assign(HlClipboard, {
  copy,
});
