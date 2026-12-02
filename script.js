// ---------- 生成文章列表（首页 / 归档页共用） ----------
(function renderPosts() {
  var list = document.getElementById('post-list');
  if (!list || !window.POSTS) return;

  var prefix = document.body.getAttribute('data-root') || '';
  var limit = parseInt(list.getAttribute('data-limit'), 10);
  var posts = window.POSTS;
  if (limit > 0) posts = posts.slice(0, limit);

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  posts.forEach(function (post) {
    var card = el('a', 'post-card reveal');
    card.href = prefix + post.file;

    var meta = el('div', 'post-meta');
    var time = el('time', null, post.date);
    time.setAttribute('datetime', post.date);
    meta.appendChild(time);
    meta.appendChild(el('span', 'tag', post.tag));

    card.appendChild(meta);
    card.appendChild(el('h3', null, post.title));
    card.appendChild(el('p', null, post.desc));
    card.appendChild(el('span', 'post-read', '阅读全文 →'));
    list.appendChild(card);
  });
})();

// ---------- 小星星背景 ----------
(function makeStars() {
  var container = document.getElementById('stars');
  if (!container || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var count = window.innerWidth < 640 ? 35 : 70;
  var fragment = document.createDocumentFragment();
  for (var i = 0; i < count; i++) {
    var star = document.createElement('span');
    star.className = 'star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDelay = (Math.random() * 4).toFixed(2) + 's';
    star.style.animationDuration = (3 + Math.random() * 3).toFixed(2) + 's';
    fragment.appendChild(star);
  }
  container.appendChild(fragment);
})();

// ---------- 元素滚入时轻轻出现 ----------
(function revealOnScroll() {
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (item) { item.classList.add('visible'); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  items.forEach(function (item) { observer.observe(item); });
})();

// ---------- 页脚年份 ----------
(function setYear() {
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
