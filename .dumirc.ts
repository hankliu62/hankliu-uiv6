import { defineConfig } from 'dumi';
import path from 'path';

export default defineConfig({
  title: 'HankLiu UI',
  
  // 输出目录
  outputPath: 'dist-docs',
  
  // 使用编译后的代码
  alias: {
    '@hankliu/hankliu-ui': path.resolve(__dirname, './lib'),
    '@hankliu/hankliu-ui/es': path.resolve(__dirname, './es'),
  },
  
  // 额外的 webpack 配置
  chainWebpack(memo) {
    memo.resolve.alias.set('@hankliu/hankliu-ui', path.resolve(__dirname, './lib'));
    memo.resolve.alias.set('@hankliu/hankliu-ui/es', path.resolve(__dirname, './es'));
    
    return memo;
  },
  
  // 主题配置
  themeConfig: {
    name: 'HankLiu UI',
    logo: 'https://gw.alipayobjects.com/zos/basement_prod/4f81893d-1809-42c5-a99b-f454915d6ced.svg',
    primaryColor: '#1677ff',
  },
});
