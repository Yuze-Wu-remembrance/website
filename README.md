# 个人主页

邬宇泽（Yuze Wu）的个人主页，一个纯静态网站。

## 本地预览

直接用浏览器打开 `index.html` 即可；也可以在本目录启动一个本地服务：

```bash
# Python
python -m http.server 8000
```

然后访问 <http://localhost:8000>。

## 文件说明

| 文件 | 作用 |
| --- | --- |
| `index.html` | 页面结构、文案和链接 |
| `styles.css` | 样式、配色和响应式布局 |
| `script.js` | 星星背景、滚动出现动画、年份 |
| `favicon.svg` | 网站图标 |

## 想改内容？

- 名字、介绍、链接：编辑 `index.html` 里的文字和 `href`
- 配色：修改 `styles.css` 顶部的 `:root` 变量
- 作品卡片：复制 `index.html` 里 `project-card` 那一块，改成自己的项目

> 小提醒：这是一份**公开**主页，请不要把生日、学校、家庭住址、邮箱、账号密码等私人信息写进去。

## 部署

仓库：`git@github.com:Yuze-Wu-remembrance/website.git`

推送后，到 GitHub 仓库 **Settings → Pages**，Source 选 `main` / `root`，保存后就能通过
`https://yuze-wu-remembrance.github.io/website/` 访问啦（首次生效可能需要几分钟）。
