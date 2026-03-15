import * as React from 'react';
import { Breadcrumb } from 'antd';
import IconRight from '@hankliu/icons/IconRight';
import appendDefaultProps from '../_util/appendDefaultProps';

appendDefaultProps();

// antd 6 已移除 Breadcrumb 的 ref 支持，创建一个自定义 Breadcrumb 组件
const CustomBreadcrumb = (props: any) => {
  const { separator, ...restProps } = props;
  return (
    <Breadcrumb
      separator={separator || <IconRight />}
      {...restProps}
    />
  );
};

export * from 'antd/lib/breadcrumb';

export default CustomBreadcrumb;