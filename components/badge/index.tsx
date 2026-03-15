import * as React from 'react';
import { Badge, BadgeProps } from 'antd';
import cs from 'classnames';
import appendDefaultProps from '../_util/appendDefaultProps';

appendDefaultProps();

export { BadgeProps };

function HlBadge(props: BadgeProps) {
  const { dot, children, count, ...rest } = props;
  let { status, className } = props;
  
  return (
    <Badge {...rest} dot={dot} count={count} status={status}>
      {children}
    </Badge>
  );
}

// antd 6 中 Ribbon 已改为 Badge.Ribbon
HlBadge.Ribbon = Badge.Ribbon;

export default HlBadge;