# 你的个人网站 — 使用指南

## 文件结构

```
my-site/
├── index.html      ← 网站主页面（所有内容都在这里）
├── style.css       ← 样式（颜色、字体、布局）
├── script.js       ← 交互逻辑（页面切换、语言切换等）
├── README.md       ← 你正在看的这个文件
├── posts/
│   └── media/      ← 博客用的图片、动图放这里
├── gallery/
│   ├── for-friends/ ← "给朋友的"文件夹的画放这里
│   └── oc/          ← OC的画放这里
└── world/           ← 世界观相关的图片放这里
```

## 快速上手

### 1. 在本地预览
直接双击 `index.html` 用浏览器打开就能看。
或者用 VS Code 装 "Live Server" 插件，右键 index.html → Open with Live Server，
这样改代码保存后浏览器自动刷新。

### 2. 改你的个人信息
打开 `index.html`，搜索 `【改这里】`，所有需要你改的地方都标了这个。

### 3. 发新博客帖子
在 `index.html` 里找到 `page-blog` 这个 section，在里面加一个新的 card：

```html
<article class="card">
  <div class="card-title">你的标题</div>
  <div class="card-meta">2026-03-24 · <span class="tag">标签</span></div>
  <div class="card-body">
    <p>你的内容</p>
  </div>
</article>
```

最新的帖子放在最上面。

### 4. 在帖子里加图片/动图
把文件放到 `posts/media/` 目录，然后在帖子的 card-body 里加：

```html
<!-- 普通图片 -->
<img src="posts/media/你的图片.jpg" alt="描述" style="border-radius:6px; margin:12px 0;">

<!-- 动图（gif直接用img标签就会动） -->
<img src="posts/media/你的动图.gif" alt="描述" style="border-radius:6px; margin:12px 0;">

<!-- 嵌入B站视频 -->
<iframe width="100%" height="360" 
  src="//player.bilibili.com/player.html?bvid=你的BV号" 
  frameborder="0" allowfullscreen
  style="border-radius:6px; margin:12px 0;">
</iframe>
```

### 5. 加画到画廊
1. 把图片文件放到对应文件夹（`gallery/for-friends/` 或 `gallery/oc/`）
2. 在 `index.html` 的对应 gallery-folder div 里加：

```html
<div class="gallery-item" onclick="openLightbox(this)">
  <img src="gallery/for-friends/文件名.png" alt="画的描述">
  <div class="gallery-item-info">
    <div class="gallery-item-title">画的标题</div>
  </div>
</div>
```

### 6. 加新的画廊文件夹
两步：
1. 在 gallery-folders div 里加按钮：
```html
<button class="folder-btn" data-folder="新文件夹" onclick="switchFolder(this)">
  文件夹名
</button>
```
2. 在下面加内容区：
```html
<div class="gallery-folder" id="folder-新文件夹" style="display:none;">
  <div class="gallery-grid">
    <!-- 画放这里 -->
  </div>
</div>
```

### 7. 设置提问箱
最简单的方案：
1. 去 https://formspree.io 注册（免费50条/月）
2. 创建一个 form，拿到你的 form ID
3. 在 index.html 的提问箱 section 里取消注释 form 标签
4. 把 YOUR_ID 换成你的 formspree ID
5. 别人提交后你会收到邮件
6. 把问答手动加到"已回复"区域

### 8. 双语支持
任何元素加上 `data-zh` 和 `data-en` 属性就自动支持语言切换：
```html
<span data-zh="你好世界" data-en="Hello World">你好世界</span>
```
不加这两个属性的内容不会被切换（适合博客正文这种不需要翻译的内容）。

### 9. 加新的外部链接
在 link-list div 里复制一个 link-item：
```html
<a class="link-item" href="https://你的链接" target="_blank">
  <div class="link-icon">图标emoji</div>
  <div>
    <div class="link-name">平台名</div>
    <div class="link-desc">描述</div>
  </div>
</a>
```

## 部署到网上

### 方法1：Netlify（推荐，最简单）
1. 去 https://netlify.com 注册
2. 把整个 `my-site` 文件夹直接拖拽到 Netlify 的部署页面
3. 完成！你会得到一个 xxx.netlify.app 的链接

### 方法2：GitHub Pages（需要会用 Git）
1. 在 GitHub 建一个 repository
2. 把代码推上去
3. Settings → Pages → 选 main branch → Save
4. 访问 你的用户名.github.io/仓库名

## 之后升级的方向

当你熟悉了 HTML/CSS/JS 之后，可以考虑：
- 图片太多了？把图片迁移到 Cloudflare R2，HTML里只放链接
- 想要更好的博客？把帖子内容从HTML里抽出来放到独立的 markdown 文件，用JS动态加载
- 想要真正的提问箱？用 Supabase 做数据库
- 代码太多想重构？迁移到 Astro 框架
- 想学前端？开始学 React 或 Svelte

## 有问题？
改坏了不怕，反正你有原始文件。
最坏的情况就是 Ctrl+Z 撤回，或者重新下载 skeleton。
