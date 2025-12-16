#!/bin/bash

echo "🚀 NotebookLM Clone - Netlify 部署脚本"
echo "========================================"
echo ""

# 检查 dist 目录
if [ ! -d "dist" ]; then
    echo "⚠️  dist 目录不存在，正在构建..."
    bun run build
    if [ $? -ne 0 ]; then
        echo "❌ 构建失败！"
        exit 1
    fi
    echo "✅ 构建成功！"
else
    echo "✅ dist 目录已存在"
fi

# 创建部署包
echo ""
echo "📦 正在创建部署包..."
zip -r netlify-deploy.zip dist netlify.toml > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo "✅ 部署包创建成功：netlify-deploy.zip"
else
    echo "❌ 部署包创建失败！"
    exit 1
fi

# 显示文件大小
FILESIZE=$(du -sh netlify-deploy.zip | cut -f1)
echo "   文件大小：$FILESIZE"

echo ""
echo "🌐 部署选项："
echo ""
echo "1️⃣  Netlify Drop (最简单)："
echo "   → 访问: https://app.netlify.com/drop"
echo "   → 拖放文件: netlify-deploy.zip"
echo ""
echo "2️⃣  Netlify CLI："
echo "   → netlify login"
echo "   → netlify deploy --prod --dir=dist"
echo ""
echo "3️⃣  本地预览："
echo "   → bun run preview"
echo ""

# 询问是否启动本地预览
read -p "是否启动本地预览？(y/N) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo ""
    echo "🌐 启动本地预览服务器..."
    bun run preview
fi
