/* ━━━ 헤브론 뮤직 — 첫 화면과 도시 안내가 같이 쓰는 작은 플레이어 (2026-12-30) ━━━
   음악 단추를 처음 누를 때만 불러온다. 모양은 /jogakbo.css 의 .mz.
   곡을 더하거나 차례를 바꿀 때는 아래 LIST 한 곳만 고친다. 맨 위 묶음의 첫 곡이 먼저 나온다.

   YouTube 가 정한 것 (Required Minimum Functionality, Developer Policies):
   - 영상은 늘 보여야 하고 가로세로 200px 보다 작아지면 안 된다 → "소리만 듣기"는 두지 않는다.
   - 영상 위를 무엇으로도 가리지 않는다 → 곡 신청은 영상 아래에 편다.
   - 화면을 열 때 저절로 틀지 않는다. 듣는 분이 음악이나 곡을 눌러 영상이 보일 때만 이어서 튼다.
     (아이폰처럼 막는 곳에서는 영상을 한 번 더 누른다)
   - 어느 사이트에서 트는지 YouTube 에 알린다(referrerPolicy). 빠지면 "오류 153" 으로 안 나온다. */
(function () {
  if (window.hgMusic) return;

  var LIST = [
    { id: 'jazz', name: 'Jazz', items: [          /* Joy Kim 사모님, The Mason Nook */
      { v: 'yCJwrVoxFLI', t: 'Cozy Jazz' },
      { p: 'PLMgAKjEdoLHsPHqdamlR-BO8o0Q7_dQSk', t: 'The Mason Nook' }
    ] },
    { id: 'healing', name: 'Healing', items: [    /* 오일권 목사님, Bloom Again Music */
      { v: 'gNejf_F1hpw', t: 'Autumn Quiet Hours' },
      { p: 'PLHl4MfXsebn14zs3Rj-8W23TS9WO8-Pgb', t: 'Bloom Again Music' },
      { v: 'kMPNHuehfCs', t: 'Overflow, Summer Healing' }
    ] },
    { id: 'worship', name: 'Worship', items: [
      { v: 'xG9KXSf20vk', t: 'Shepherd, Amanda Cook (Cover)' }
    ] }
  ];

  var WHEN = [['언제나', 'Any time'], ['새벽 (5-7시)', 'Early morning (5 to 7)'], ['아침 (9-11시)', 'Morning (9 to 11)'], ['오후 (1-5시)', 'Afternoon (1 to 5)'], ['저녁 (7-10시)', 'Evening (7 to 10)']];

  var genre = 0, song = 0, el = null, back = null, pos = { r: 12, b: 78 };
  function two(ko, en) { return '<span class="ko">' + ko + '</span><span class="en">' + en + '</span>'; }
  function $(s) { return el.querySelector(s); }

  function build() {
    el = document.createElement('section');
    el.className = 'jg mz';
    el.tabIndex = -1;
    el.setAttribute('aria-label', '헤브론 뮤직, Hebron Music');
    el.innerHTML =
      '<div class="mz-h"><p class="mz-t"></p>' +
        '<button type="button" class="mz-b" data-m="size"></button>' +
        '<button type="button" class="mz-b" data-m="close">' + two('닫기', 'Close') + '</button></div>' +
      '<div class="mz-v"></div>' +
      '<div class="mz-l"><div class="mz-g">' +
        LIST.map(function (g, i) { return '<button type="button" class="tab" data-g="' + i + '">' + g.name + '</button>'; }).join('') +
      '</div><div class="mz-n">' +
        '<button type="button" class="mz-b" data-m="prev">' + two('이전 곡', 'Previous') + '</button>' +
        '<button type="button" class="mz-b" data-m="next">' + two('다음 곡', 'Next') + '</button>' +
        '<button type="button" class="mz-b mz-r" data-m="ask" aria-expanded="false">' + two('곡 신청', 'Request') + '</button>' +
      '</div>' +
      '<a class="mz-b mz-y" target="_blank" rel="noopener">' + two('안 나오면 YouTube에서 듣기', 'Not playing? Open on YouTube') + '</a>' +
      '<form class="mz-f" hidden>' +
        '<label>' + two('YouTube 링크', 'YouTube link') + '<input class="inp" name="url" type="text" inputmode="url" required></label>' +
        '<label>' + two('이름 (안 적어도 돼요)', 'Name (optional)') + '<input class="inp" name="name" type="text"></label>' +
        '<label>' + two('듣고 싶은 때', 'When you’d like to hear it') + '<select class="inp" name="when">' + WHEN.map(function (w) { return '<option value="' + w[0] + '"></option>'; }).join('') + '</select></label>' +
        '<label>' + two('하고 싶은 말 (안 적어도 돼요)', 'Message (optional)') + '<input class="inp" name="message" type="text"></label>' +
        '<button type="submit" class="btn go">' + two('신청하기', 'Send request') + '</button>' +
      '</form><p class="mz-s" role="status"></p></div>';
    document.body.appendChild(el);
    el.addEventListener('click', onClick);
    $('.mz-f').addEventListener('submit', onSubmit);
    drag($('.mz-h'));
    window.addEventListener('resize', place);
  }

  function show() {
    var g = LIST[genre], it = g.items[song], f = document.createElement('iframe');
    $('.mz-t').innerHTML = '<b></b><span></span>';
    $('.mz-t b').textContent = it.t;
    $('.mz-t span').textContent = g.name;
    f.title = 'YouTube: ' + it.t;
    f.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen');
    f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    f.allowFullscreen = true;
    f.src = 'https://www.youtube.com/embed/' + (it.p ? 'videoseries?list=' + it.p + '&' : it.v + '?') + 'rel=0&playsinline=1&autoplay=1';
    $('.mz-y').href = 'https://www.youtube.com/' + (it.p ? 'playlist?list=' + it.p : 'watch?v=' + it.v);
    $('.mz-v').textContent = '';
    $('.mz-v').appendChild(f);
    [].forEach.call(el.querySelectorAll('[data-g]'), function (b, i) {
      b.classList.toggle('on', i === genre);
      b.setAttribute('aria-pressed', String(i === genre));
    });
    $('[data-m="prev"]').hidden = $('[data-m="next"]').hidden = g.items.length < 2;
  }

  function size(small) {
    el.classList.toggle('mz-sm', small);
    $('[data-m="size"]').innerHTML = small ? two('크게', 'Bigger') : two('작게', 'Smaller');
    place();
  }

  /* 화면 밖으로 나가지 않게 */
  function place() {
    if (!el || el.hidden) return;
    var w = document.documentElement.clientWidth, h = window.innerHeight;
    pos.r = Math.max(0, Math.min(pos.r, w - el.offsetWidth));
    pos.b = Math.max(0, Math.min(pos.b, h - el.offsetHeight));
    el.style.right = pos.r + 'px';
    el.style.bottom = pos.b + 'px';
  }

  /* 제목 줄을 잡고 옮긴다. 손가락과 마우스 모두 */
  function drag(bar) {
    var s = null;
    bar.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button')) return;
      s = { x: e.clientX, y: e.clientY, r: pos.r, b: pos.b };
      bar.setPointerCapture(e.pointerId);
    });
    bar.addEventListener('pointermove', function (e) {
      if (!s) return;
      pos.r = s.r - (e.clientX - s.x);
      pos.b = s.b - (e.clientY - s.y);
      place();
    });
    bar.addEventListener('pointerup', function () { s = null; });
    bar.addEventListener('pointercancel', function () { s = null; });
  }

  function onClick(e) {
    var b = e.target.closest('button');
    if (!b) return;
    var m = b.getAttribute('data-m'), n = LIST[genre].items.length;
    if (b.hasAttribute('data-g')) { genre = +b.getAttribute('data-g'); song = 0; show(); }
    else if (m === 'prev') { song = (song + n - 1) % n; show(); }
    else if (m === 'next') { song = (song + 1) % n; show(); }
    else if (m === 'size') size(!el.classList.contains('mz-sm'));
    else if (m === 'ask') ask($('.mz-f').hidden);
    else if (m === 'close') close();
  }

  function ask(on) {
    $('.mz-f').hidden = !on;
    var en = document.documentElement.lang === 'en';
    [].forEach.call($('select').options, function (o, i) { o.textContent = WHEN[i][en ? 1 : 0]; });
    $('[data-m="ask"]').setAttribute('aria-expanded', String(on));
    $('.mz-s').textContent = '';
    place();
    if (on) $('.mz-f input').focus();
  }

  /* 받는 곳은 예전과 같다: /api/submit-form (type: music) */
  function onSubmit(e) {
    e.preventDefault();
    var f = e.target, url = f.elements.url.value.trim(), who = f.elements.name.value.trim(), msg = f.elements.message.value.trim();
    var go = f.querySelector('[type="submit"]');
    if (!url) return;
    go.disabled = true;
    fetch('/api/submit-form', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'music',
        subject: '[음악 신청] ' + (who || '익명'),
        body: '링크: ' + url + '\n듣고 싶은 때: ' + f.elements.when.value + (msg ? '\n하고 싶은 말: ' + msg : ''),
        name: who,
        website: url
      })
    }).then(function (r) {
      if (!r.ok) throw 0;
      f.reset();
      ask(false);
      $('.mz-s').innerHTML = two('신청을 받았어요. 저희가 살펴볼게요.', 'We got your request and will review it.');
    }).catch(function () {
      $('.mz-s').innerHTML = two('보내지 못했어요. 잠시 뒤에 다시 눌러 주세요.', 'It didn’t send. Please try again in a moment.');
    }).then(function () { go.disabled = false; place(); });
  }

  /* 닫으면 영상도 지운다. 보이지 않는 곳에서 소리가 나지 않게 */
  function close() {
    $('.mz-v').textContent = '';
    el.hidden = true;
    if (back && back.focus) back.focus();
  }

  function open() {
    if (el && !el.hidden) { size(false); el.focus({ preventScroll: true }); return; }
    back = document.activeElement;
    if (!el) build();
    genre = song = 0;
    el.hidden = false;
    ask(false);
    show();
    size(false);
    el.focus({ preventScroll: true });
  }

  window.hgMusic = { open: open, close: close };
})();
