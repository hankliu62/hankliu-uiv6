/**
 * 批量修复 Less 样式文件
 * antd 6 使用 CSS-in-JS，不再需要单独的 Less 文件
 * 对于简单的 re-export 组件，删除无效的 Less 导入
 */

const fs = require('fs');
const path = require('path');

const componentsDir = path.join(__dirname, '..', 'components');

// 需要删除的 Less 导入模式（这些文件在 antd 6 中不存在）
const invalidPatterns = [
  "antd/lib/",
  "~antd/lib/",
];

function processFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  let newContent = content;
  let modified = false;

  // 检查是否包含无效的 antd 样式导入
  const lines = content.split('\n');
  const newLines = lines.filter(line => {
    const isInvalid = invalidPatterns.some(pattern => 
      line.includes(pattern) && line.includes('.less')
    );
    if (isInvalid) {
      modified = true;
      return false;
    }
    return true;
  });

  if (modified) {
    newContent = newLines.join('\n');
    // 清理空行
    newContent = newContent.replace(/\n{3,}/g, '\n\n');
    fs.writeFileSync(filePath, newContent);
    console.log(`Fixed: ${filePath}`);
    return true;
  }
  return false;
}

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  
  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      // 检查是否是组件目录
      const styleDir = path.join(filePath, 'style');
      if (fs.existsSync(styleDir)) {
        const indexLess = path.join(styleDir, 'index.less');
        if (fs.existsSync(indexLess)) {
          processFile(indexLess);
        }
      }
      walkDir(filePath);
    }
  }
}

console.log('Processing Less files...');
walkDir(componentsDir);
console.log('Done!');
