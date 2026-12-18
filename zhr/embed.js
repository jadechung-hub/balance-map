/* Z-HR 인사 전문가 자격과정 1기 — rebox.asia /z-hr 페이지 본문 로더
   아임웹 페이지(/z-hr)에 Z-HR v3 본문(02~08 섹션)을 주입합니다.
   - 사이트 공통 푸터 코드에서 /z-hr 에서만 이 파일을 불러옵니다.
   - CSS/이미지/영상/폰트는 https://jadechung-hub.github.io/balance-map/zhr/ 에서 제공합니다.
*/
(function () {
  var CDN = 'https://jadechung-hub.github.io/balance-map/zhr/';
  var path = location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
  if (path !== '/z-hr') return;
  if (document.getElementById('zhr-mount')) return;

  function addCss() {
    if (document.querySelector('link[data-zhr-css]')) return;
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = CDN + 'site.css?v=1';
    l.setAttribute('data-zhr-css', '1');
    document.head.appendChild(l);
  }

  function placeholder() {
    var m = document.createElement('div');
    m.id = 'zhr-mount';
    m.style.minHeight = '320px';
    return m;
  }

  function mount() {
    var m = placeholder();
    var main = document.querySelector('main') || document.body;
    main.appendChild(m);
    return m;
  }

  addCss();
  var slot = mount();

  fetch(CDN + 'payload.html?v=1', { cache: 'force-cache' })
    .then(function (r) { return r.text(); })
    .then(function (html) {
      html = html.replace(/<link[^>]*>/gi, '').replace(/<script[\s\S]*?<\/script>/gi, '');
      slot.style.minHeight = '';
      slot.innerHTML = html;
      var s = document.createElement('script');
      s.src = CDN + 'site.js?v=1';
      s.async = true;
      document.body.appendChild(s);
    })
    .catch(function () { /* 로드 실패 시 빈 상태 유지 (페이지 자체는 정상 표시) */ });
})();
