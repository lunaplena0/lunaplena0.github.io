(() => {
  const pages = [
    'z-index:30;--lz:1;--d:.1s;animation-duration:1.1s',
    'z-index:29;--lz:2;--d:.22s',
    'z-index:28;--lz:3;--d:.34s',
    'z-index:27;--lz:4;--d:.46s',
    'z-index:26;--lz:5;--d:.58s',
    'z-index:25;--lz:6;--d:.7s',
    'z-index:24'
  ];

  const overlay = document.createElement('div');
  overlay.id = 'badabiBookLoader';
  overlay.className = 'badabi-loader-overlay';
  overlay.innerHTML = `
    <div class="badabi-loader" role="status" aria-live="polite">
      <div class="book">
        ${pages.map((s, i) => `<div class="leaf${i === 0 ? ' cover' : ''}" style="${s}"><div class="face"></div><div class="face back"></div></div>`).join('')}
        <div class="back-cover"></div>
      </div>
      <span>노래책 불러오는 중…</span>
    </div>
  `;

  const mount = () => {
    if (!document.getElementById('badabiBookLoader')) document.body.prepend(overlay);
  };
  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount, { once: true });

  window.hideBookLoader = () => {
    const el = document.getElementById('badabiBookLoader');
    if (!el) return;
    el.classList.add('is-done');
    setTimeout(() => el.remove(), 350);
  };
})();
