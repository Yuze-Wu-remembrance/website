# 邬宇泽的个人博客

一个**纯静态**博客：没有数据库、没有后端函数、没有构建步骤。文章就是一个个 HTML 文件，写完后 `git push` 即上线。

## 为什么做成静态（关于免费套餐）

动态博客需要跑服务器代码、连数据库，会消耗请求数 / 运行时长 / 存储等免费额度，而各家额度政策随时可能调整。静态站点只是把现成文件发出去，不调用后端、不查库，静态资产请求通常也不按 Worker 调用计费——**基本不存在「免费额度用完了网站就垮」的问题**。代价是没有自带评论和在线后台，但对个人小博客来说够用了。

## 目录结构

```
webside/
├── index.html              博客首页（最新文章 + 关于 + 工具箱 + 联系）
├── article/
│   ├── index.html          全部文章归档
│   ├── _template.html      写新文章用的模板（复制它，别删）
│   ├── 2026-12-02-hello-world.html
│   └── 2026-12-02-static-blog.html
├── posts.js                ★ 文章清单，唯一需要手动维护的数据文件
├── styles.css              全站样式、随机背景与蒙版、文章排版
├── script.js               生成文章列表、星星背景、滚动动画、年份
├── favicon.svg
└── README.md
```

## 写新文章（三步）

1. 复制 `article/_template.html`，改名为 `article/2026-12-03-我的标题.html`（用日期开头，方便排序）。
2. 打开它，把带 `TODO` 的 `<title>`、`.article-kicker`、`<h1>`、`.article-lead` 和 `.article-body` 换成自己的内容。正文可以用 `<h2>`、`<p>`、`<ul>`、`<blockquote>`、`<pre><code>`。
3. 在根目录 `posts.js` 的数组**最前面**加一条：

```js
{
  title: "文章标题",
  date: "2026-12-03",
  tag: "随笔",
  desc: "列表里显示的一小段摘要。",
  file: "article/2026-12-03-我的标题.html"
}
```

首页会自动显示最新 3 篇，归档页显示全部，**都不用改 HTML**。最后：

```bash
git add .
git commit -m "Add new post"
git push
```

## 随机背景

每次打开页面，会随机挑一张背景图。蒙版会根据图片明暗自动调深浅（亮图压得更暗，保证白字可读）。

- 图片不放在仓库里，直接引用米游社 CDN：`bg-01`（亮）、`bg-02`（暗），URL 写在 `styles.css` 的 `.bg-image` 规则里。仓库因此不存大图。
- 想加第三张：在每个 HTML 的 `<head>` 里给 `backgrounds` 数组加上名字 → 在 `styles.css` 里补一条 `html[data-bg="bg-03"] .bg-image { background-image: url("图片地址"); ... }` 和对应的 `.bg-mask` 规则。
- 小提醒：图片托管在第三方 CDN，如果哪天链接失效，背景会退回纯深色 `--bg`，页面仍可正常阅读。

## 本地预览

直接双击 `index.html` 就能看（纯静态，`file://` 也能正常显示文章列表）；或者起个本地服务：

```bash
python -m http.server 8000
```

然后访问 <http://localhost:8000>。

## 部署

本站通过 GitHub Pages 部署。推送到 `main` 分支后，GitHub Actions 会自动发布仓库根目录；也可以在仓库的 **Actions** 页面查看部署状态。

- 仓库：<https://github.com/Yuze-Wu-remembrance/website>
- 网站（自定义域名）：<http://wyz-remembrance.top/>
- GitHub Pages 默认地址：<https://Yuze-Wu-remembrance.github.io/website/>

新增或修改文章后，提交并推送到 `main` 即可触发部署。首次部署或部署设置变更时，可在仓库 **Settings → Pages** 确认 **Build and deployment** 的 **Source** 为 **GitHub Actions**。

自定义域名目前可通过 HTTP 访问；GitHub Pages 尚未签发该域名的 HTTPS 证书。证书签发后，可在 **Settings → Pages** 开启 **Enforce HTTPS**。

## 所有权与版权

- **本站归邬宇泽所有**：网页代码、页面设计、文章内容的所有权及著作权归邬宇泽所有。
- **背景插画版权归米哈游**：© miHoYo（上海米哈游网络科技股份有限公司）／《崩坏：星穹铁道》，此处仅作个人非商业展示，不作商业用途。以上声明已写在每页页脚。若日后站点转为商用，需取得授权或更换为自有 / 已授权素材。

## 隐私提醒

这是**公开仓库 + 公开网站**，请不要写入生日、学校、住址、邮箱、账号密码等私人信息。
