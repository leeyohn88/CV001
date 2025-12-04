# 李月恩个人简历网站

这是一个基于 Next.js 开发的个人简历网站，支持前端展示和后台数据管理。

## 功能特性

- 📄 **简历展示**：美观的个人简历展示页面
- 🔧 **后台管理**：完整的后台管理系统，支持数据的增删改查
- 📱 **响应式设计**：适配各种设备屏幕
- 💾 **数据持久化**：使用 JSON 文件存储数据

## 技术栈

- **框架**：Next.js 14
- **语言**：TypeScript
- **样式**：CSS
- **HTTP 客户端**：Axios

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

打开浏览器访问 [http://localhost:3000](http://localhost:3000) 查看简历展示页面。

访问 [http://localhost:3000/admin](http://localhost:3000/admin) 进入后台管理页面。

## 项目结构

```
├── app/
│   ├── api/
│   │   └── resume/
│   │       └── route.ts      # API 路由
│   ├── admin/
│   │   └── page.tsx          # 后台管理页面
│   ├── globals.css           # 全局样式
│   ├── layout.tsx            # 根布局
│   └── page.tsx              # 首页（简历展示）
├── data/
│   └── resume.json           # 简历数据文件
├── lib/
│   └── data.ts               # 数据操作工具函数
└── types/
    └── resume.ts             # TypeScript 类型定义
```

## 使用说明

### 查看简历

访问首页即可查看完整的个人简历，包括：
- 个人信息
- 教育经历
- 工作经历
- 技能
- 项目经历

### 管理数据

1. 访问 `/admin` 页面进入后台管理
2. 使用顶部标签页切换不同的数据模块
3. 修改或添加数据
4. 点击"保存所有更改"按钮保存数据

### 数据格式

所有数据存储在 `data/resume.json` 文件中，采用 JSON 格式。你可以直接编辑该文件，或者通过后台管理页面进行修改。

## 构建生产版本

```bash
npm run build
npm start
```

## 许可证

MIT

