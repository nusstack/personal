#!/bin/bash

# 部署到远程服务器
# 用法: ./deploy-remote.sh user@your-server.com /path/to/portfolio

set -e

if [ -z "$1" ] || [ -z "$2" ]; then
    echo "用法: $0 user@server.com /path/to/portfolio"
    exit 1
fi

SERVER=$1
REMOTE_PATH=$2
LOCAL_PATH=$(pwd)

echo "🚀 开始部署到 $SERVER"

# 1. 本地构建
echo "📦 本地构建..."
npm run build

# 2. 复制文件到服务器
echo "📤 上传文件..."
rsync -avz --delete \
    --exclude='node_modules' \
    --exclude='.git' \
    --exclude='dist' \
    -e ssh \
    "$LOCAL_PATH/" \
    "$SERVER:$REMOTE_PATH/"

# 3. 在服务器上构建并启动 Docker
echo "🐳 服务器上构建 Docker 镜像..."
ssh "$SERVER" "cd $REMOTE_PATH && docker-compose down && docker-compose up -d --build"

# 4. 检查健康状态
echo "✅ 检查服务状态..."
sleep 5
ssh "$SERVER" "docker-compose ps"

echo ""
echo "🎉 部署完成! 访问 http://$SERVER 查看"
