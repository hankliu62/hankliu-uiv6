# @hankliu/hankliu-ui

[![NPM version][npm-image]][npm-url] [![npm download][download-image]][download-url] [![build status][github-actions-image]][github-actions-url] [![Codecov][codecov-image]][codecov-url] [![bundle size][bundlephobia-image]][bundlephobia-url] [![dumi][dumi-image]][dumi-url]

[npm-image]: http://img.shields.io/npm/v/@hankliu/hankliu-ui.svg?style=flat-square
[npm-url]: https://www.npmjs.com/package/@hankliu/hankliu-ui
[travis-image]: https://img.shields.io/travis/hankliu62/hankliu-ui/master?style=flat-square
[github-actions-image]: https://github.com/hankliu62/hankliu-ui/workflows/CI/badge.svg
[github-actions-url]: https://github.com/hankliu62/hankliu-ui/actions
[codecov-image]: https://img.shields.io/codecov/c/github/hankliu62/hankliu-ui/master.svg?style=flat-square
[codecov-url]: https://app.codecov.io/gh/hankliu62/hankliu-ui
[download-image]: https://img.shields.io/npm/dm/@hankliu/hankliu-ui.svg?style=flat-square
[download-url]: https://npmjs.org/package/@hankliu/hankliu-ui
[bundlephobia-url]: https://bundlephobia.com/package/@hankliu/hankliu-ui
[bundlephobia-image]: https://badgen.net/bundlephobia/minzip/@hankliu/hankliu-ui
[dumi-url]: https://github.com/umijs/dumi
[dumi-image]: https://img.shields.io/badge/docs%20by-dumi-blue?style=flat-square

🥭 基于 `AntDesign@6.x` 和 `React@19` 的企业级 `UI` 组件库，一套企业级 `UI` 设计语言和 `React` 组件库

## 安装

```bash
npm install @hankliu/hankliu-ui --save
```

或者

```bash
yarn add @hankliu/hankliu-ui
```

或者

```bash
pnpm add @hankliu/hankliu-ui
```

## 使用

```tsx
import { Button, Select } from '@hankliu/hankliu-ui';

const App = () => {
  return (
    <div>
      <Button type="primary">Primary Button</Button>
      <Select
        options={[
          { label: 'Option 1', value: '1' },
          { label: 'Option 2', value: '2' },
        ]}
        placeholder="Please select"
      />
    </div>
  );
};

export default App;
```

## 特性

- 🍉 基于 `AntDesign@6.x`，具有其所有特性
- 🍑 新增更多高质量 `React` 组件，开箱即用
- 🚀 基于 `React@19`，享受最新 React 特性
- 📦 支持 Tree Shaking，按需引入

## 依赖要求

- React >= 18.2.0
- React-dom >= 18.2.0

## 兼容环境

- 现代浏览器 (Chrome, Firefox, Safari, Edge 最新版本)
- 支持服务端渲染 (SSR)
- [Electron](https://www.electronjs.org/)

| [<img src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/edge/edge_48x48.png" alt="IE / Edge" width="24px" height="24px" />](http://godban.github.io/browsers-support-badges/)<br>IE / Edge | [<img src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/firefox/firefox_48x48.png" alt="Firefox" width="24px" height="24px" />](http://godban.github.io/browsers-support-badges/)<br>Firefox | [<img src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/chrome/chrome_48x48.png" alt="Chrome" width="24px" height="24px" />](http://godban.github.io/browsers-support-badges/)<br>Chrome | [<img src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/safari/safari_48x48.png" alt="Safari" width="24px" height="24px" />](http://godban.github.io/browsers-support-badges/)<br>Safari | [<img src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/electron/electron_48x48.png" alt="Electron" width="24px" height="24px" />](http://godban.github.io/browsers-support-badges/)<br>Electron |
| --- | --- | --- | --- | --- |
| Edge | last 2 versions | last 2 versions | last 2 versions | last 2 versions |

## 本地开发

克隆到本地开发:

```bash
$ git clone https://github.com/hankliu62/hankliu-ui.git hankliu-ui
$ cd hankliu-ui
$ pnpm install
$ pnpm start
```

打开浏览器访问 http://localhost:8000

## 可用命令

```bash
# 开发
pnpm dev         # 启动 dumi 开发服务器
pnpm start       # 同上

# 构建
pnpm build       # 构建 dumi 静态文档
pnpm compile     # 编译组件库 (lib/, es/)
pnpm dist        # 构建 UMD 分发包

# 工具
pnpm clean       # 清理构建产物
pnpm prettier    # 格式化代码
```

## 组件列表

### 通用组件

- Button / 按钮
- Icon / 图标
- Typography / 排版

### 表单组件

- Input / 输入框
- InputNumber / 数字输入框
- Select / 选择器
- TreeSelect / 树选择
- Cascader / 级联选择
- AutoComplete / 自动完成
- DatePicker / 日期选择器
- TimePicker / 时间选择器
- Form / 表单

### 数据展示

- Table / 表格
- Tree / 树
- List / 列表
- Card / 卡片
- Carousel / 轮播图
- Collapse / 折叠面板
- Timeline / 时间轴
- Tag / 标签
- Badge / 徽标
- Avatar / 头像
- Image / 图片

### 反馈组件

- Modal / 对话框
- Drawer / 抽屉
- Message / 全局提示
- Notification / 通知提醒框
- Progress / 进度条
- Spin / 加载
- Skeleton / 骨架屏

### 导航组件

- Menu / 菜单
- Tabs / 标签页
- Breadcrumb / 面包屑
- Pagination / 分页
- Steps / 步骤条

### 业务组件

- hl-modal / 自定义 Modal
- hl-select / 自定义 Select
- hl-tree-select / 自定义树选择
- hl-tag / 自定义标签
- hl-table / 自定义表格
- hl-spin / 自定义加载
- hl-image / 图片预览
- hl-carousel / 轮播
- hl-popover / 气泡卡片
- captcha / 验证码
- video-player / 视频播放器
- audio-player / 音频播放器
- image-cropper / 图片裁剪
- color-picker / 颜色选择器

## 链接

- [文档网站](./dist-docs/) - 运行 `pnpm build` 构建
- [组件文档](./components/) - 查看 components 目录中的组件源码和文档
- [更新日志](./UPDATE.zh-CN.md)

## 免责声明

本项目只做个人练习以及私人项目使用，非商业用途，如有侵权，请告知本人进行删除。

非商业用途产品，如果 `Fork` 本项目使用于商业用途，造成法律责任，请自行解决，与本人无关。
