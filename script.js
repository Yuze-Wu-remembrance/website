// 小星星背景
(function makeStars() {
  const container = document.getElementById('stars');
  if (!container || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const count = window.innerWidth < 640 ? 35 : 70;
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const star = document.createElement('span');
    star.className = 'star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDelay = (Math.random() * 4).toFixed(2) + 's';
    star.style.animationDuration = (3 + Math.random() * 3).toFixed(2) + 's';
    fragment.appendChild(star);
  }
  container.appendChild(fragment);
})();

// 元素滚入时轻轻出现
(function revealOnScroll() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  items.forEach((item) => observer.observe(item));
})();

// 页脚年份
document.getElementById('year').textContent = new Date().getFullYear();
