/* ━━━ 조각보 — 모든 페이지가 같이 쓰는 동작: 언어 바꾸기, 메뉴 열고 닫기, 음악 켜기 ━━━
   화면은 /jogakbo.css, 기준은 docs/DESIGN_JOGAKBO.md
   ⚠️ HTML의 onclick 은 전역 함수만 본다 — toggleLang, openMenu, closeMenu, toggleMenu, openMusic 은 전역으로 둔다. */
(function () {
  var root = document.documentElement;
  function id(x) { return document.getElementById(x); }

  /* 버튼에는 '지금 언어'가 아니라 '누르면 될 언어'를 그 언어로 쓴다 */
  function label() {
    var l = id('lang-label'), en = root.lang === 'en';
    if (l) { l.textContent = en ? '한국어' : 'English'; l.lang = en ? 'ko' : 'en'; }
    [].forEach.call(document.querySelectorAll('[data-ph-ko]'), function (i) {
      i.placeholder = i.getAttribute(en ? 'data-ph-en' : 'data-ph-ko');
    });
  }
  window.toggleLang = function () {
    root.lang = root.lang === 'ko' ? 'en' : 'ko';
    try { localStorage.setItem('hg_lang', root.lang); } catch (e) {}
    label();
    document.dispatchEvent(new CustomEvent('hg-lang', { detail: root.lang }));
  };

  /* 헤브론 뮤직 — 단추를 처음 누를 때만 /jogakbo-music.js 를 불러온다 (도시 안내의 activateMusic 도 같은 파일을 쓴다) */
  window.openMusic = function () {
    if (window.hgMusic) return window.hgMusic.open();
    if (id('hgMusicJs')) return;
    var s = document.createElement('script');
    s.id = 'hgMusicJs'; s.src = '/jogakbo-music.js';
    s.onload = function () { window.hgMusic.open(); };
    s.onerror = function () { s.remove(); };
    document.head.appendChild(s);
  };

  function set(on) {
    var d = id('hgDrawer'), o = id('hgMenuOverlay'), b = id('hgBurger');
    if (!d) return;
    d.classList.toggle('on', on);
    if (o) o.classList.toggle('on', on);
    if (b) b.setAttribute('aria-expanded', String(on));
  }
  var timer = null, byMouse = false;
  window.openMenu = function () {
    set(true);
    var a = id('hgDrawer') && id('hgDrawer').querySelector('a');
    if (a && !byMouse) setTimeout(function () { a.focus(); }, 60);
  };
  window.closeMenu = function () { clearTimeout(timer); set(false); };
  window.toggleMenu = function () {
    var d = id('hgDrawer');
    if (d && d.classList.contains('on')) window.closeMenu(); else window.openMenu();
  };

  document.addEventListener('pointerdown', function (e) { byMouse = e.pointerType === 'mouse'; }, true);
  document.addEventListener('keydown', function (e) {
    byMouse = false;
    var d = id('hgDrawer');
    if (e.key === 'Escape' && d && d.classList.contains('on')) { window.closeMenu(); id('hgBurger').focus(); }
  }, true);

  function start() {
    label();
    var d = id('hgDrawer');
    if (!d) return;
    /* 마우스로 연 메뉴는 커서가 밖에 2초 머물면 접힌다. 휴대폰과 키보드로 연 메뉴는 건드리지 않는다 (2026-11-03) */
    d.addEventListener('mouseenter', function () { clearTimeout(timer); });
    d.addEventListener('mouseleave', function () {
      if (!byMouse || !d.classList.contains('on')) return;
      clearTimeout(timer);
      timer = setTimeout(function () { if (!d.matches(':hover')) window.closeMenu(); }, 2000);
    });
    /* 키보드로 메뉴를 끝까지 지나가면 접는다 */
    d.addEventListener('focusout', function (e) {
      if (e.relatedTarget && !d.contains(e.relatedTarget) && e.relatedTarget !== id('hgBurger')) window.closeMenu();
    });
    d.addEventListener('click', function (e) { if (e.target.closest('a')) window.closeMenu(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
