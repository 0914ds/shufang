# NotebookLM Clone - 部署指南

## 方法一：Netlify Drop (推荐 - 最简单)

1. 访问 [Netlify Drop](https://app.netlify.com/drop)
2. 将 `netlify-deploy.zip` 文件拖放到页面中
3. Netlify 会自动解压并部署你的站点
4. 部署完成后，你会获得一个 `.netlify.app` 域名

**部署包位置**: `notebooklm-clone/netlify-deploy.zip`

## 方法二：Netlify CLI (需要认证)

```bash
# 1. 安装 Netlify CLI
bun add -g netlify-cli

# 2. 登录 Netlify
netlify login

# 3. 部署站点
cd notebooklm-clone
netlify deploy --prod --dir=dist
```

## 方法三：Git + Netlify 自动部署

1. 将代码推送到 GitHub/GitLab
2. 在 [Netlify](https://app.netlify.com) 创建新站点
3. 连接你的 Git 仓库
4. 配置构建设置：
   - **Build command**: `bun run build`
   - **Publish directory**: `dist`
5. 点击 "Deploy site"

## 方法四：本地预览

```bash
cd notebooklm-clone

# 使用 Vite 预览
bun run preview

# 或使用简单的 HTTP 服务器
cd dist && python3 -m http.server 8080
```

## 项目配置说明

项目已包含 `netlify.toml` 配置文件：
- ✅ SPA 路由重定向已配置
- ✅ 远程图片源已配置
- ✅ 构建命令已设置

## 故障排查

### 404 错误
确保 `netlify.toml` 或 `dist/_redirects` 文件存在，包含：
```
/*    /index.html   200
```

### 构建失败
运行 `bun run build` 检查本地构建是否成功。

### 样式丢失
检查 `dist/` 目录是否包含 `assets/` 文件夹及所有 CSS/JS 文件。
