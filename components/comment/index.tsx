/**
 * antd 6 已移除 Comment 组件，这里使用自定义实现
 * 基于 antd 5 的 Comment 组件逻辑
 */
import React from 'react';
import cs from 'classnames';

export interface CommentProps {
  /** Comment id */
  id?: React.Key;
  /** The element to display as the comment author. */
  author?: React.ReactNode;
  /** The element to display as the comment avatar - generally an antd Avatar */
  avatar?: React.ReactNode;
  /** The element to display below the comment body. */
  actions?: React.ReactNode[];
  /** The main comment content */
  content?: React.ReactNode;
  /** Comment datetime */
  datetime?: React.ReactNode;
  /** Nested comments */
  children?: React.ReactNode;
  prefixCls?: string;
  className?: string;
  style?: React.CSSProperties;
}

const Comment: React.FC<CommentProps> = ({
  prefixCls = 'hlui-comment',
  className,
  style,
  children,
  ...restProps
}) => {
  const renderContent = () => {
    const { actions, author, avatar, content, datetime } = restProps as CommentProps;

    return (
      <div className={`${prefixCls}-content`}>
        <div className={`${prefixCls}-content-author`}>
          {avatar && <div className={`${prefixCls}-content-author-avatar`}>{avatar}</div>}
          <div className={`${prefixCls}-content-author-name`}>
            {author && <span className={`${prefixCls}-content-author-name-text`}>{author}</span>}
            {datetime && <span className={`${prefixCls}-content-author-time`}>{datetime}</span>}
          </div>
        </div>
        <div className={`${prefixCls}-body`}>
          <div className={`${prefixCls}-body-content`}>{content}</div>
        </div>
        {actions && <div className={`${prefixCls}-actions`}>{actions}</div>}
      </div>
    );
  };

  return (
    <div className={cs(prefixCls, className)} style={style}>
      <div className={`${prefixCls}-inner`}>
        {renderContent()}
      </div>
      {children && <div className={`${prefixCls}-children`}>{children}</div>}
    </div>
  );
};

export default Comment;
