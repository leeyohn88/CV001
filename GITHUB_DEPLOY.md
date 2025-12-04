# 将项目发布到 GitHub 指南

## 方法一：使用 Git 命令行（推荐）

### 1. 安装 Git

如果还没有安装 Git，请先下载安装：
- 访问：https://git-scm.com/download/win
- 下载并安装 Git for Windows

### 2. 初始化 Git 仓库

在项目目录下打开终端（PowerShell 或 CMD），执行：

```bash
# 初始化 Git 仓库
git init

# 添加所有文件
git add .

# 创建初始提交
git commit -m "Initial commit: 李月恩个人简历网站"
```

### 3. 在 GitHub 上创建新仓库

1. 登录 GitHub：https://github.com
2. 点击右上角的 "+" 号，选择 "New repository"
3. 填写仓库信息：
   - Repository name: `liyueen-resume`（或你喜欢的名称）
   - Description: `李月恩个人简历网站`
   - 选择 Public（公开）或 Private（私有）
   - **不要**勾选 "Initialize this repository with a README"
4. 点击 "Create repository"

### 4. 连接本地仓库到 GitHub

在终端中执行（将 `YOUR_USERNAME` 替换为你的 GitHub 用户名）：

```bash
# 添加远程仓库地址
git remote add origin https://github.com/YOUR_USERNAME/liyueen-resume.git

# 将代码推送到 GitHub
git branch -M main
git push -u origin main
```

### 5. 输入 GitHub 凭证

- 如果使用 HTTPS，需要输入 GitHub 用户名和 Personal Access Token（不是密码）
- 如果使用 SSH，需要先配置 SSH 密钥

## 方法二：使用 GitHub Desktop（图形界面）

### 1. 安装 GitHub Desktop

- 访问：https://desktop.github.com/
- 下载并安装 GitHub Desktop

### 2. 使用 GitHub Desktop 发布

1. 打开 GitHub Desktop
2. 点击 "File" -> "Add Local Repository"
3. 选择项目目录：`C:\Users\Lenovo\Desktop\个人网站`
4. 点击 "Publish repository" 按钮
5. 填写仓库名称和描述
6. 选择是否公开
7. 点击 "Publish Repository"

## 方法三：使用 GitHub 网页直接上传

### 1. 创建新仓库

在 GitHub 上创建一个新仓库（参考方法一的步骤 3）

### 2. 上传文件

1. 在新建的仓库页面，点击 "uploading an existing file"
2. 将项目文件夹中的所有文件拖拽到网页上
3. 在页面底部填写提交信息："Initial commit"
4. 点击 "Commit changes"

## 注意事项

### 敏感信息

项目中的 `data/resume.json` 文件包含个人信息，如果不想公开，可以：

1. 在 `.gitignore` 中添加 `data/resume.json`
2. 或者创建 `data/resume.example.json` 作为示例文件

### 部署到 Vercel（可选）

GitHub 仓库创建后，可以免费部署到 Vercel：

1. 访问：https://vercel.com
2. 使用 GitHub 账号登录
3. 点击 "New Project"
4. 选择你的 GitHub 仓库
5. 点击 "Deploy"

Vercel 会自动部署你的 Next.js 网站，并提供免费的域名。

## 后续更新

每次修改代码后，使用以下命令更新 GitHub：

```bash
git add .
git commit -m "描述你的更改"
git push
```

