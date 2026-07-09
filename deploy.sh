# 部署脚本 - 在项目目录下运行

# 1. 本地构建
echo "正在构建项目..."
npm run build

# 2. 复制文件到服务器（替换为你的服务器地址）
# scp -r ./dist Dockerfile docker-compose.yml nginx.conf user@your-server:/path/to/portfolio/

# 3. 在服务器上运行
# ssh user@your-server "cd /path/to/portfolio && docker-compose up -d --build"

# 4. 查看日志
# ssh user@your-server "docker logs -f portfolio"

# 5. 如果更新了代码，重新部署
# npm run build && scp -r ./dist user@your-server:/path/to/portfolio/ && ssh user@your-server "cd /path/to/portfolio && docker-compose restart"
