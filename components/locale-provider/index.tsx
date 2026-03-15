/**
 * antd 6 使用 ConfigProvider 替代 LocaleProvider
 * 这里保持向后兼容
 */
import { ConfigProvider } from 'antd';
import appendDefaultProps from '../_util/appendDefaultProps';

appendDefaultProps();

// antd 6 中 LocaleProvider 已合并到 ConfigProvider
// 导出 ConfigProvider 作为 LocaleProvider
export { ConfigProvider as LocaleProvider };

// 导出 locale 类型
export type { Locale } from 'antd/es/locale';

// 导出常用 locale
// @ts-ignore
export const zhCN = require('antd/es/locale/zh_CN').default;
// @ts-ignore
export const enUS = require('antd/es/locale/en_US').default;