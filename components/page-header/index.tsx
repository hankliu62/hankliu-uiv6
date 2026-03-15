/**
 * antd 6 已移除 PageHeader 组件，这里使用自定义实现
 * 基于 antd 5 的 PageHeader 组件逻辑
 */
import React from 'react';
import cs from 'classnames';
import { Breadcrumb } from 'antd';
import type { BreadcrumbProps } from 'antd';
import type { AvatarProps } from 'antd';

export interface PageHeaderProps {
  /** PageHeader 的 className */
  className?: string;
  /** 确认离开的回调 */
  onBack?: (e: React.MouseEvent<HTMLDivElement>) => void;
  /** 自定义 back icon */
  backIcon?: React.ReactNode;
  /** 顶部标题 */
  title?: React.ReactNode;
  /** 描述性文字 */
  subTitle?: React.ReactNode;
  /** 面包屑 */
  breadcrumb?: BreadcrumbProps;
  /** 面包屑配置 */
  breadcrumbProps?: BreadcrumbProps;
  /** 标签列表 */
  tags?: React.ReactNode[];
  /** 操作区 */
  extra?: React.ReactNode;
  /** 底部额外内容 */
  footer?: React.ReactNode;
  /** 头像 */
  avatar?: React.ReactElement<AvatarProps>;
  /** 自定义样式 */
  style?: React.CSSProperties;
  /** 是否显示回到顶部按钮 */
  showFromTop?: boolean;
}

const PageHeader: React.FC<PageHeaderProps> = ({
  className,
  onBack,
  backIcon,
  title,
  subTitle,
  breadcrumb,
  breadcrumbProps,
  tags,
  extra,
  footer,
  avatar,
  style,
  ...restProps
}) => {
  const prefixCls = 'hlui-page-header';

  const renderHeader = () => {
    if (!title && !subTitle && !avatar) {
      return null;
    }
    return (
      <div className={`${prefixCls}-heading`}>
        {onBack && (
          <div className={`${prefixCls}-heading-left`} onClick={onBack}>
            {backIcon || <span className={`${prefixCls}-back-icon`} />}
          </div>
        )}
        {avatar && <div className={`${prefixCls}-heading-avatar`}>{avatar}</div>}
        <div className={`${prefixCls}-heading-title`}>{title}</div>
        {subTitle && <div className={`${prefixCls}-heading-sub-title`}>{subTitle}</div>}
        {tags && <div className={`${prefixCls}-heading-tags`}>{tags}</div>}
      </div>
    );
  };

  return (
    <div className={cs(prefixCls, className)} style={style} {...restProps}>
      {(breadcrumb || breadcrumbProps) && (
        <div className={`${prefixCls}-breadcrumb`}>
          <Breadcrumb {...breadcrumb} {...breadcrumbProps} />
        </div>
      )}
      {renderHeader()}
      {extra && <div className={`${prefixCls}-extra`}>{extra}</div>}
      {footer && <div className={`${prefixCls}-footer`}>{footer}</div>}
    </div>
  );
};

export type { BreadcrumbProps };

export default PageHeader;