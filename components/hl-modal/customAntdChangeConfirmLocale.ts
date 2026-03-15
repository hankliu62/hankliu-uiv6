import type { ModalLocale } from 'antd';

// antd 6 中国际化方式已改变，这里简化处理
export default function customAntdChangeConfirmLocale(_newLocale?: ModalLocale) {
  // antd 6 中国际化方式已改变
  console.warn('customAntdChangeConfirmLocale: antd 6 国际化方式已变化');
}