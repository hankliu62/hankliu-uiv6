// 简化的 warning - antd 6 内部 API 已变化
const devWarning = (valid: boolean, message: string) => {
  if (!valid) {
    console.warn(message);
  }
};

export default devWarning;