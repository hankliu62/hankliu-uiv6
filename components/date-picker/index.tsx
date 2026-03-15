import * as React from 'react';
import { DatePicker } from 'antd';
import appendDefaultProps from '../_util/appendDefaultProps';

appendDefaultProps();

const { RangePicker } = DatePicker;

type AntdRangePickerProps = React.ComponentProps<typeof RangePicker>;
type AntdDatePickerProps = React.ComponentProps<typeof DatePicker>;

export interface HlDatePickerProps extends Omit<AntdDatePickerProps, 'size'> {
  size?: AntdDatePickerProps['size'] | 'medium' | 'smedium';
}

export interface HlRangePickerProps extends Omit<AntdRangePickerProps, 'size'> {
  size?: AntdRangePickerProps['size'] | 'medium' | 'smedium';
}

const HlRangePicker = React.forwardRef<any, HlRangePickerProps>((props, ref) => {
  const { size, className, ...rest } = props;
  let finalSize = size;
  let finalClassName = className;
  if (size === 'medium' || size === 'smedium') {
    finalSize = undefined;
    finalClassName = `hlui-range-${size} ${className || ''}`;
  }
  // eslint-disable-next-line react/jsx-props-no-spreading
  return (
    <RangePicker
      {...rest}
      size={finalSize as AntdDatePickerProps['size']}
      className={finalClassName}
      // @ts-ignore
      ref={ref}
    />
  );
});

const HlDatePicker = React.forwardRef<any, HlDatePickerProps>((props, ref) => {
  const { size, className, ...rest } = props;
  let finalSize = size;
  let finalClassName = className;
  if (size === 'medium' || size === 'smedium') {
    finalSize = undefined;
    finalClassName = `hlui-datepicker-${size} ${className || ''}`;
  }
  // eslint-disable-next-line react/jsx-props-no-spreading
  return (
    <DatePicker
      {...rest}
      size={finalSize as AntdDatePickerProps['size']}
      className={finalClassName}
      // @ts-ignore
      ref={ref}
    />
  );
});

// eslint-disable-next-line react/jsx-props-no-spreading
export default HlDatePicker;
export { HlRangePicker };