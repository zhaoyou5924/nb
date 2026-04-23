# 个人网站

这是一个可直接部署到 Vercel 的静态个人网站。

## 文件结构

- `index.html`：主页与全部栏目内容
- `styles.css`：站点视觉与响应式样式
- `script.js`：导航高亮与移动端抽屉交互
- `favicon.svg`：站点图标
- `vercel.json`：Vercel 发布配置

## 本地预览

直接双击 `index.html` 即可打开，或使用任意静态服务器预览。

## 发布到 Vercel

1. 把这个目录上传到 GitHub 仓库
2. 登录 [Vercel](https://vercel.com/)
3. 点击 `Add New...` -> `Project`
4. 导入你的 GitHub 仓库
5. Framework Preset 选择 `Other`
6. Root Directory 保持当前目录
7. 点击 `Deploy`

这是纯静态站点，不需要安装依赖，也不需要构建命令。

## 上线后建议

- 替换页面里的示例文案为你的真实信息
- 绑定你自己的域名
- 如果后续要接留言功能，可接入表单服务或无服务器函数
