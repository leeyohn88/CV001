# Git 初始化脚本
# 使用方法：在 PowerShell 中运行 .\setup-git.ps1

Write-Host "=== 李月恩个人简历网站 - Git 初始化脚本 ===" -ForegroundColor Green
Write-Host ""

# 检查 Git 是否安装
try {
    $gitVersion = git --version
    Write-Host "✓ Git 已安装: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Git 未安装" -ForegroundColor Red
    Write-Host ""
    Write-Host "请先安装 Git:" -ForegroundColor Yellow
    Write-Host "1. 访问 https://git-scm.com/download/win" -ForegroundColor Cyan
    Write-Host "2. 下载并安装 Git for Windows" -ForegroundColor Cyan
    Write-Host "3. 安装完成后重新运行此脚本" -ForegroundColor Cyan
    Write-Host ""
    exit
}

Write-Host ""
Write-Host "正在初始化 Git 仓库..." -ForegroundColor Yellow

# 初始化 Git 仓库
if (Test-Path .git) {
    Write-Host "✓ Git 仓库已存在" -ForegroundColor Green
} else {
    git init
    Write-Host "✓ Git 仓库初始化完成" -ForegroundColor Green
}

# 添加所有文件
Write-Host ""
Write-Host "正在添加文件..." -ForegroundColor Yellow
git add .
Write-Host "✓ 文件已添加" -ForegroundColor Green

# 创建初始提交
Write-Host ""
Write-Host "正在创建初始提交..." -ForegroundColor Yellow
git commit -m "Initial commit: 李月恩个人简历网站"
Write-Host "✓ 初始提交创建完成" -ForegroundColor Green

Write-Host ""
Write-Host "=== 下一步操作 ===" -ForegroundColor Green
Write-Host ""
Write-Host "1. 在 GitHub 上创建新仓库:" -ForegroundColor Yellow
Write-Host "   - 访问 https://github.com/new" -ForegroundColor Cyan
Write-Host "   - 填写仓库名称（如：liyueen-resume）" -ForegroundColor Cyan
Write-Host "   - 不要勾选 'Initialize this repository with a README'" -ForegroundColor Cyan
Write-Host "   - 点击 'Create repository'" -ForegroundColor Cyan
Write-Host ""
Write-Host "2. 连接本地仓库到 GitHub（替换 YOUR_USERNAME 为你的 GitHub 用户名）:" -ForegroundColor Yellow
Write-Host "   git remote add origin https://github.com/YOUR_USERNAME/liyueen-resume.git" -ForegroundColor Cyan
Write-Host "   git branch -M main" -ForegroundColor Cyan
Write-Host "   git push -u origin main" -ForegroundColor Cyan
Write-Host ""
Write-Host "完成！" -ForegroundColor Green

