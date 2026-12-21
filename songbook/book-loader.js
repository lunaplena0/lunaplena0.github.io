(() => {
  const STORAGE_KEY = 'badabiBookLoaderLastShownDate';
  const MIN_VISIBLE_MS = 1200;

  // 브라우저의 현지 날짜를 기준으로 하루에 한 번만 표시합니다.
  const getLocalDateKey = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  let shouldShow = true;
  try {
    shouldShow = localStorage.getItem(STORAGE_KEY) !== getLocalDateKey();
  } catch (error) {
    // 저장소를 사용할 수 없는 환경에서는 기존처럼 로더를 표시합니다.
    console.warn('로딩 이미지 표시 기록을 확인할 수 없습니다.', error);
  }

  let shownAt = 0;
  let hideRequested = false;
  let hideScheduled = false;

  const pages = [
    'z-index:30;--lz:1;--d:.2s;animation-duration:1.1s',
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

  const finishHide = () => {
    if (hideScheduled) return;
    const el = document.getElementById('badabiBookLoader');
    if (!el) return;
    hideScheduled = true;
    const remaining = Math.max(0, MIN_VISIBLE_MS - (Date.now() - shownAt));
    window.setTimeout(() => {
      const current = document.getElementById('badabiBookLoader');
      if (!current) return;
      current.classList.add('is-done');
      window.setTimeout(() => current.remove(), 350);
    }, remaining);
  };

  const mount = () => {
    if (!shouldShow || document.getElementById('badabiBookLoader')) return;
    shownAt = Date.now();
    document.body.prepend(overlay);
    try {
      localStorage.setItem(STORAGE_KEY, getLocalDateKey());
    } catch (error) {
      console.warn('로딩 이미지 표시 기록을 저장할 수 없습니다.', error);
    }
    if (hideRequested) finishHide();
  };

  if (shouldShow) {
    if (document.body) mount();
    else document.addEventListener('DOMContentLoaded', mount, { once: true });
  }

  // 데이터 로드 완료 시 호출됩니다. 첫 표시일에는 최소 1.2초 노출 후 사라집니다.
  // 오늘 이미 표시했다면 오버레이가 생성되지 않으므로 아무것도 표시하지 않습니다.
  window.hideBookLoader = () => {
    if (!shouldShow) return;
    hideRequested = true;
    finishHide();
  };
})();
