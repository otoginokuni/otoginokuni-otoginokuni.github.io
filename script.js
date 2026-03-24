/* ============================================
   SCRIPT.JS — 网站的所有交互逻辑
   
   目前有这些功能：
   1. 页面切换（点侧边栏导航）
   2. 画廊文件夹切换
   3. Lightbox（点画看大图）
   4. 语言切换（中/英）
   5. 移动端侧边栏开关
   
   【你可能想改的地方】
   - 想加新页面？搜 "switchPage"
   - 想改语言文字？搜 "data-zh" 和 "data-en"
   ============================================ */

// ---- 当前状态 ----
let currentPage = 'home';    // 当前显示的页面
let currentLang = 'zh';      // 当前语言

// ============================================
// 1. 页面切换
// ============================================

/**
 * 切换到指定页面
 * @param {string} pageId - 页面ID，对应 section 的 id 去掉 "page-" 前缀
 * @param {Event} event - 点击事件（可选）
 * 
 * 【工作原理】
 * - 所有页面 section 默认 display:none
 * - 点击导航时，隐藏当前页面，显示目标页面
 * - 同时更新导航的 active 状态
 */
function switchPage(pageId, event) {
  if (event) event.preventDefault();

  // 隐藏所有页面
  document.querySelectorAll('.page-section').forEach(function(section) {
    section.style.display = 'none';
  });

  // 显示目标页面
  var targetPage = document.getElementById('page-' + pageId);
  if (targetPage) {
    targetPage.style.display = 'block';
    // 加一个进入动画
    targetPage.classList.remove('animate-in');
    // 这个 trick 是为了重新触发动画（直接加 class 不会重新播放）
    void targetPage.offsetWidth;  
    targetPage.classList.add('animate-in');
  }

  // 更新导航高亮
  document.querySelectorAll('.nav-link').forEach(function(link) {
    link.classList.remove('active');
  });
  var activeLink = document.querySelector('.nav-link[data-page="' + pageId + '"]');
  if (activeLink) {
    activeLink.classList.add('active');
  }

  currentPage = pageId;

  // 移动端：切换页面后关闭侧边栏
  closeSidebar();

  // 滚到顶部
  window.scrollTo(0, 0);
}


// ============================================
// 2. 画廊文件夹切换
// ============================================

/**
 * 切换画廊文件夹
 * @param {HTMLElement} btn - 被点击的文件夹按钮
 * 
 * 【怎么加新文件夹】
 * 1. 在 index.html 的 gallery-folders div 里加一个 button：
 *    <button class="folder-btn" data-folder="新文件夹id" onclick="switchFolder(this)">
 *      文件夹名
 *    </button>
 * 2. 在下面加一个对应的 gallery-folder div：
 *    <div class="gallery-folder" id="folder-新文件夹id" style="display:none;">
 *      ...你的画...
 *    </div>
 */
function switchFolder(btn) {
  var folderId = btn.getAttribute('data-folder');

  // 隐藏所有文件夹内容
  document.querySelectorAll('.gallery-folder').forEach(function(folder) {
    folder.style.display = 'none';
  });

  // 显示目标文件夹
  var targetFolder = document.getElementById('folder-' + folderId);
  if (targetFolder) {
    targetFolder.style.display = 'block';
  }

  // 更新按钮状态
  document.querySelectorAll('.folder-btn').forEach(function(b) {
    b.classList.remove('active');
  });
  btn.classList.add('active');
}


// ============================================
// 3. Lightbox（大图查看）
// ============================================

/**
 * 打开 lightbox 看大图
 * @param {HTMLElement} item - 被点击的 gallery-item
 * 
 * 【工作原理】
 * gallery-item 里的 img 的 src 就是缩略图，
 * 点击后把同一个 src 放到 lightbox 的大图里显示。
 * 如果你想要缩略图和大图用不同文件（比如缩略图压缩过的），
 * 可以给 img 加一个 data-full="大图路径" 属性。
 */
function openLightbox(item) {
  var img = item.querySelector('img');
  if (!img) return;

  var fullSrc = img.getAttribute('data-full') || img.src;
  document.getElementById('lightbox-img').src = fullSrc;
  document.getElementById('lightbox').classList.add('show');

  // 禁止背景滚动
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('show');
  document.body.style.overflow = '';
}

// 按 ESC 关闭 lightbox
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeLightbox();
  }
});


// ============================================
// 4. 语言切换
// ============================================

/**
 * 切换语言
 * @param {string} lang - 'zh' 或 'en'
 * 
 * 【工作原理】
 * 所有需要翻译的文字元素都有 data-zh 和 data-en 两个属性。
 * 切换语言时遍历所有这些元素，把 textContent 换成对应语言的值。
 * 
 * 【怎么让新内容支持双语】
 * 给元素加上 data-zh="中文" data-en="English" 即可。
 * 例如：<span data-zh="你好" data-en="Hello">你好</span>
 * 
 * 注意：只有带 data-zh/data-en 的元素会被切换。
 * 博客帖子内容这种长文你大概不想翻译，那就不加这两个属性。
 */
function setLang(lang) {
  currentLang = lang;

  // 更新所有带 data-zh/data-en 的元素
  document.querySelectorAll('[data-' + lang + ']').forEach(function(el) {
    var text = el.getAttribute('data-' + lang);
    if (text) {
      el.textContent = text;
    }
  });

  // 更新语言按钮状态
  document.querySelectorAll('.lang-btn').forEach(function(btn) {
    btn.classList.remove('active');
  });
  // 找到对应的按钮
  document.querySelectorAll('.lang-btn').forEach(function(btn) {
    if (btn.textContent.trim() === (lang === 'zh' ? '中文' : 'EN')) {
      btn.classList.add('active');
    }
  });

  // 更新 html lang 属性（对SEO有帮助）
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

  // 保存到 localStorage，下次打开记住
  try {
    localStorage.setItem('site-lang', lang);
  } catch(e) {
    // localStorage 不可用就算了
  }
}


// ============================================
// 5. 移动端侧边栏
// ============================================

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('sidebarOverlay').classList.toggle('show');
}

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('show');
}


// ============================================
// 初始化
// ============================================

// 页面加载时：
// 1. 检查有没有保存的语言偏好
// 2. 检查 URL hash 决定显示哪个页面（比如 #blog 直接跳博客）
document.addEventListener('DOMContentLoaded', function() {
  // 恢复语言设置
  try {
    var savedLang = localStorage.getItem('site-lang');
    if (savedLang) {
      setLang(savedLang);
    }
  } catch(e) {}

  // URL hash 路由（可选功能）
  // 如果URL是 yoursite.com/#blog 就直接显示博客页
  var hash = window.location.hash.replace('#', '');
  if (hash && document.getElementById('page-' + hash)) {
    switchPage(hash);
  }
});

// 监听 hash 变化（浏览器前进/后退按钮）
window.addEventListener('hashchange', function() {
  var hash = window.location.hash.replace('#', '');
  if (hash && document.getElementById('page-' + hash)) {
    switchPage(hash);
  }
});
