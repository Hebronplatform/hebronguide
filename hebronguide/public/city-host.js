/* 도시 환대지기: 안내(volunteer.html)와 입회원서(city-host-apply.html)가 같이 쓰는 동작.
   신청을 열고 닫는 곳. 서버(api/submit-form.js 의 OPEN)와 같은 값이어야 한다. */
(function () {
  var HOST_OPEN = false;   /* 환대지기 신청과 추천 */

  var ROLES_OPEN = false;   /* 여섯 자리 봉사 신청 */

  var d = document, $ = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };
  function show(key, on) {
    $('[data-' + key + '="open"]').forEach(function (e) { e.hidden = !on; });
    $('[data-' + key + '="closed"]').forEach(function (e) { e.hidden = on; });
  }
  show('host', HOST_OPEN); show('roles', ROLES_OPEN);

  var q = new URLSearchParams(location.search), city = (q.get('city') || '').slice(0, 40);
  if (city) $('a[data-way]').forEach(function (a) {
    a.href = '/city-host-apply.html?way=' + a.getAttribute('data-way') + '&city=' + encodeURIComponent(city);
  });

  var f = d.getElementById('hostForm');
  if (!f || !HOST_OPEN) return;
  var el = f.elements, id = function (x) { return d.getElementById(x); };
  var CHECKS = $('#checks input').map(function (i) { return i.name; });
  var way = function () { return el.way.value; };

  function turn() {
    var w = way();
    $('[data-for]', f).forEach(function (e) { e.hidden = e.getAttribute('data-for') !== w; });
    id('ap-h').textContent = w === 'self' ? '환대지기 입회원서' : '환대지기 추천하기';
    el.spirit.checked = false;   /* 문장이 바뀌면 다시 읽고 표시한다 */
    clear();
  }
  function clear() {
    $('.err', f).forEach(function (e) { e.hidden = true; e.textContent = ''; });
    $('.bad', f).forEach(function (e) { e.classList.remove('bad'); });
    $('[aria-invalid]', f).forEach(function (e) { e.removeAttribute('aria-invalid'); });
  }
  function stop(input, where, text) {
    var e = id(where), l = input.closest('.ckr');
    e.textContent = text; e.hidden = false;
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', where);
    if (l) l.classList.add('bad');
    input.focus();
    return false;
  }
  function leftText(n) { return '아직 표시하지 않은 칸이 ' + n + '개 있어요. 걸리는 점이 있으면 「먼저 상의하고 싶어요」에 표시해 주세요.'; }
  /* 고친 칸의 빨간 표시는 바로 지운다 */
  function mend(e) {
    var i = e.target, l = i.closest('.ckr'), was = l && l.classList.contains('bad');
    if (i.name === 'way' || (i.type === 'checkbox' && !i.checked)) return;
    if (l) l.classList.remove('bad');
    var w = i.getAttribute('aria-invalid') && i.getAttribute('aria-describedby');
    i.removeAttribute('aria-invalid');
    if (i.name === 'talk' || (was && CHECKS.indexOf(i.name) > -1)) {
      var n = i.name === 'talk' ? 0 : CHECKS.filter(function (c) { return !el[c].checked; }).length;
      if (!n) $('#checks .ckr').forEach(function (x) { x.classList.remove('bad'); });
      id('checks_e').hidden = !n; id('checks_e').textContent = n ? leftText(n) : '';
    } else if (w) { id(w).hidden = true; id(w).textContent = ''; }
  }
  f.addEventListener('change', mend); f.addEventListener('input', function (e) { if (e.target.type !== 'checkbox' && e.target.type !== 'radio') mend(e); });
  function ready() {
    clear();
    var c = el.contact.value.trim(), mail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c), tel = !/@/.test(c) && c.replace(/\D/g, '').length >= 7;
    if (!mail && !tel) return stop(el.contact, 'h_contact_e', '연락드릴 전화번호나 이메일을 적어 주세요.');
    if (!el.spirit.checked) return stop(el.spirit, 'spirit_e', '환대 정신을 읽고 표시해 주세요. 표시하셔야 보낼 수 있어요.');
    if (way() === 'self' && !el.talk.checked) {
      var left = CHECKS.filter(function (n) { return !el[n].checked; });
      if (left.length) {
        left.forEach(function (n) { el[n].closest('.ckr').classList.add('bad'); });
        return stop(el[left[0]], 'checks_e', leftText(left.length));
      }
    }
    if (way() === 'recommend' && !el.asked.checked) return stop(el.asked, 'asked_e', '그분께 먼저 여쭤보고 표시해 주세요.');
    if (!el.privacy.checked) return stop(el.privacy, 'privacy_e', '읽고 표시해 주세요. 동의하셔야 연락드릴 수 있어요.');
    return { mail: mail, contact: c };
  }

  $('input[name="way"]', f).forEach(function (r) { r.addEventListener('change', turn); });
  if (q.get('way') === 'recommend') $('input[value="recommend"]', f)[0].checked = true;
  if (city) el.city.value = city;
  turn();

  f.addEventListener('submit', async function (ev) {
    ev.preventDefault();
    var r = ready(), b = id('hostBtn');
    if (!r || b.disabled) return;
    var self = way() === 'self', v = function (n) { return el[n].value.trim(); };
    b.disabled = true; b.textContent = '보내는 중';
    try {
      var res = await fetch('/api/submit-form', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: self ? 'city_host' : 'city_host_recommend',
          subject: self ? '환대지기 입회원서' : '환대지기 추천',
          name: v('name'), city: v('city'),
          email: r.mail ? r.contact : '', phone: r.mail ? '' : r.contact,
          body: v('note') || '(하고 싶은 말 없음)',
          consent: {
            spirit: el.spirit.checked, privacy: el.privacy.checked,
            asked: !self && el.asked.checked, talk: self && el.talk.checked,
            checks: self ? CHECKS.filter(function (n) { return el[n].checked; }) : []
          }
        })
      });
      var j = await res.json().catch(function () { return {}; });
      if (!res.ok || !j.ok) throw new Error(res.status < 500 && j.error ? j.error : '지금은 보내지 못했어요.');
      f.hidden = true; f.reset(); id('ap-l').hidden = true; id('ap-h').textContent = self ? '환대지기 입회원서' : '환대지기 추천하기';
      var ok = id('hostOk'); ok.hidden = false; ok.focus();
    } catch (e) {
      b.disabled = false; b.textContent = '보내기';
      var s = id('send_e');
      s.textContent = (/[가-힣]/.test(e.message) ? e.message : '지금은 보내지 못했어요.') + ' 적으신 것은 그대로 있어요. hebronplatform@gmail.com 으로 「전화 부탁합니다」라고만 보내 주셔도 돼요.';
      s.hidden = false;
    }
  });
})();
