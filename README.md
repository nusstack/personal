# 陈斌 - 个人作品集网站

一个现代化的个人介绍网站，采用暗色系科技风格设计。

## 🚀 快速开始

### 1. 安装依赖

```bash
cd c:\Program Files\java\portfolio
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

### 3. 在浏览器中打开

访问 http://localhost:5173

## 📁 项目结构

```
portfolio/
├── src/
│   ├── components/     # React 组件
│   │   ├── Navbar.jsx   # 导航栏
│   │   ├── Hero.jsx     # 全屏首页
│   │   ├── About.jsx    # 个人介绍
│   │   ├── Projects.jsx # 项目经历
│   │   └── Contact.jsx  # 联系方式
│   ├── data/
│   │   └── resume.js    # 简历数据
│   ├── App.jsx          # 主应用
│   ├── main.jsx         # 入口文件
│   └── index.css        # 全局样式
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## ✨ 功能特性

- 🌙 **暗色主题** - 高级科技感暗色界面
- 💻 **代码风格Hero** - 代码编辑器风格的自我介绍
- 📱 **响应式设计** - 适配 PC 端，版心 1700px
- 🎨 **渐变效果** - 丰富的 CSS 渐变和动画
- 🔗 **平滑滚动** - 页面内平滑导航

## 🎯 页面结构

1. **Hero** - 全屏首页，包含代码风格介绍、动态打字效果
2. **About** - 个人介绍，包含头像、基本信息、教育背景、技术栈
3. **Projects** - 项目经历，展示两个主要项目
4. **Contact** - 联系方式，包含表单和联系信息

## 🛠️ 技术栈

- React 18
- Vite 5
- Tailwind CSS 3
- Lucide React (图标库)
- Intersection Observer API (滚动动画)

## 📝 数据配置

所有个人信息都在 `src/data/resume.js` 文件中，可以随时修改。

## 🔧 构建生产版本

```bash
npm run build
```

构建产物将在 `dist` 目录中。

## 💡 后续优化建议

1. 添加真实头像图片
2. 替换视频背景（当前使用动态背景效果）
3. 完善 GitHub 和 LinkedIn 链接
4. 添加更多项目细节
5. 集成实际邮件发送功能
