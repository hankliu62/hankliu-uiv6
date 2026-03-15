---
category: Components
type: 表单
title: Form
subtitle: 表单
---

具有数据收集、校验和提交功能的表单。

## 代码示例

```tsx
import { Form, Input, Button } from '@hankliu/hankliu-ui';

export default () => (
  <Form layout="vertical">
    <Form.Item label="Username" name="username">
      <Input />
    </Form.Item>
    <Form.Item label="Password" name="password">
      <Input.Password />
    </Form.Item>
    <Form.Item>
      <Button type="primary" htmlType="submit">Submit</Button>
    </Form.Item>
  </Form>
);
```

## API

### Form

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| component | 设置 Form 渲染元素 | false \| string | form |
| fields | 表单字段配置 | FieldData[] | - |
| form | Form 实例 | FormInstance | - |
| initialValues | 表单默认值 | object | - |
| labelAlign | label 文本对齐方式 | left \| right | right |
| labelCol | label 标签布局 | object | - |
| layout | 表单布局 | horizontal \| vertical \| inline | horizontal |
| name | 表单名称 | string | - |
| preserve | 保持字段值 | boolean | true |
| requiredMark | 必填样式 | boolean \| optional | true |
| validateMessages | 验证提示信息模板 | ValidateMessages | - |
| validateOnChange | 是否在值变化时验证 | boolean | true |
| wrapperCol | 控件布局 | object | - |
| onFinish | 提交表单且数据验证成功后回调 | function(values) | - |
| onFinishFailed | 提交表单且数据验证失败后回调 | function({ values, errorFields, outOfDate }) | - |

### Form.Item

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| dependencies | 依赖字段 | NamePath[] | - |
| extra | 额外的提示信息 | ReactNode | - |
| getValueFromEvent | 获取值从事件 | function(...args) | - |
| hasFeedback | 配合 validateStatus 使用 | boolean | - |
| help | 提示信息 | ReactNode | - |
| hidden | 隐藏字段 | boolean | false |
| initialValue | 初始值 | any | - |
| label | label 标签文本 | ReactNode | - |
| labelCol | label 标签布局 | object | - |
| name | 字段名称 | NamePath | - |
| normalize | 组件获取值后，进行转换后再存入控件 | function(value, prevValue, allValues) | - |
| noStyle | 不使用样式 | boolean | false |
| required | 必填 | boolean | false |
| rules | 校验规则 | Rule[] | - |
| shouldUpdate | 是否在值更新时重新渲染 | boolean | - |
| trigger | 设置收集字段值的时机 | string | onChange |
| validateFirst | 是否在第一个规则失败后停止 | boolean | true |
| validateStatus | 校验状态 | error \| success \| validating \| warning | - |
| validateTrigger | 触发验证的事件 | string \| string[] | onChange |
| valuePropName | 组件的值的属性 | string | value |
| wrapperCol | 控件布局 | object | - |
