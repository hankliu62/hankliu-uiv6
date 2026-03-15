import * as React from 'react';
import { Breadcrumb } from 'antd';
import IconRight from '@hankliu/icons/IconRight';
import appendDefaultProps from '../_util/appendDefaultProps';

appendDefaultProps();

// antd 6 已移除 defaultProps，这里创建一个自定义 Breadcrumb 组件
const CustomBreadcrumb = React.forwardRef<any, any>((props, ref) => {
  const { separator, ...restProps } = props;
  return (
    <Breadcrumb
      ref={ref}
      separator={separator || <IconRight />}
      {...restProps}
    />
  );
});

export * from 'antd/lib/breadcrumb';

export default CustomBreadcrumb;