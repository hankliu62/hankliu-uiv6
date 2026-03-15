---
category: Components
type: 数据展示
title: Tree
subtitle: 树形控件
---

树形结构展示。

## 代码示例

```tsx
import { Tree } from '@hankliu/hankliu-ui';

const treeData = [
  {
    title: 'parent 1',
    key: '0-0',
    children: [
      { title: 'leaf 1', key: '0-0-0' },
      { title: 'leaf 2', key: '0-0-1' },
    ],
  },
];

export default () => <Tree treeData={treeData} />;
```

## API

### Tree

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| autoExpandParent | 自动展开父节点 | boolean | true |
| blockNode | 节点占据整行 | boolean | false |
| checkable | 显示复选框 | boolean | false |
| checkedKeys | 选中节点 | string[] \| { checked: string[], halfChecked: string[] } | [] |
| defaultCheckedKeys | 默认选中节点 | string[] | [] |
| defaultExpandAll | 默认展开所有节点 | boolean | false |
| defaultExpandedKeys | 默认展开节点 | string[] | [] |
| defaultSelectedKeys | 默认选中节点 | string[] | [] |
| disabled | 禁用树 | boolean | false |
| draggable | 设置节点可拖拽 | boolean \| (node) => boolean | false |
| expandedKeys | 展开节点 | string[] | - |
| filterTreeNode | 过滤节点 | function(node) | - |
| icon | 自定义图标 | ReactNode \| (props) => ReactNode | - |
| loadData | 异步加载数据 | function(node) | - |
| loadedKeys | 加载完成的节点 | string[] | - |
| multiple | 支持多选 | boolean | false |
| selectable | 是否可选中 | boolean | true |
| selectedKeys | 选中节点 | string[] | - |
| showIcon | 显示图标 | boolean | false |
| showLine | 显示连接线 | boolean \| { showLeafIcon: boolean } | false |
| treeData | 树数据 | TreeData[] | [] |
| onCheck | 点击复选框回调 | function(checkedKeys, e:{checked: bool, node, halfCheckedKeys}) | - |
| onDragEnd | 拖拽结束回调 | function({ event, node }) | - |
| onDrop | 放置回调 | function({ event, node, dragNode, dragNodesKeys }) | - |
