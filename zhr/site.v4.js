/* Z-HR HR 전문가 자격과정 — 인터랙션 + 콘텐츠 보호 */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- 1. 모바일 메뉴 ---------- */
  var nav = $('#hz-nav'), burger = $('#hz-burger');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    });
    $$('#hz-nav-m a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- 2. 스크롤 위치에 따른 내비 표시 ---------- */
  var navLinks = $$('.hz-nav__menu a');
  var secMap = navLinks.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  if ('IntersectionObserver' in window && navLinks.length) {
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          navLinks.forEach(function (a) { a.classList.remove('is-on'); });
          var i = secMap.indexOf(en.target);
          if (i > -1) navLinks[i].classList.add('is-on');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    secMap.forEach(function (s) { if (s) navIO.observe(s); });
  }

  /* ---------- 3. 히어로 필름 (붓 터치 루프 ↔ 오프닝 필름 13초) ---------- */
  var v = $('#hz-hero-video');
  if (v) {
    var film = $('#hz-film'), srcEl = $('#hz-hero-src');
    var bPlay = $('#hz-v-play'), bSound = $('#hz-v-sound'), bAgain = $('#hz-v-again'), tOut = $('#hz-v-time');
    var bFull = $('#hz-film-full');
    var LOOP_SRC = 'https://jadechung-hub.github.io/balance-map/zhr/zhr_brush_z_loop_light.mp4';
    var FULL_SRC = 'https://jadechung-hub.github.io/balance-map/zhr/zhr_logo_13s.mp4';
    var fmt = function (t) {
      if (!isFinite(t) || t < 0) t = 0;
      var m = Math.floor(t / 60), s = Math.floor(t % 60);
      return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    };
    var isLoop = function () { return film.getAttribute('data-mode') !== 'full'; };
    var paint = function () {
      if (tOut) tOut.textContent = fmt(v.currentTime) + ' / ' + fmt(v.duration || 4) + (isLoop() ? ' · 루프' : '');
      if (bPlay) {
        var paused = v.paused;
        bPlay.textContent = paused ? '재생' : '일시정지';
        bPlay.setAttribute('aria-pressed', paused ? 'false' : 'true');
      }
      if (bSound) bSound.hidden = isLoop();
    };
    var tryPlay = function () {
      var p = v.play();
      if (p && p.catch) { p.catch(function () { paint(); }); }
    };
    if (bPlay) bPlay.addEventListener('click', function () { if (v.paused) { tryPlay(); } else { v.pause(); } paint(); });
    if (bSound) bSound.addEventListener('click', function () {
      v.muted = !v.muted;
      if (!v.muted) v.volume = 0.85;
      bSound.setAttribute('aria-pressed', v.muted ? 'false' : 'true');
      bSound.textContent = v.muted ? '소리 켜기' : '소리 끄기';
      if (!v.muted) tryPlay();
    });
    if (bAgain) bAgain.addEventListener('click', function () {
      try { v.currentTime = 0; } catch (e) {}
      tryPlay();
    });
    if (bFull) bFull.addEventListener('click', function () {
      var toFull = isLoop();
      film.setAttribute('data-mode', toFull ? 'full' : 'loop');
      srcEl.src = toFull ? FULL_SRC : LOOP_SRC;
      v.loop = !toFull;
      v.muted = toFull ? false : true;
      if (bSound) { bSound.textContent = v.muted ? '소리 켜기' : '소리 끄기'; bSound.setAttribute('aria-pressed', v.muted ? 'false' : 'true'); }
      bFull.textContent = toFull ? '붓 터치 루프로 돌아가기' : '오프닝 필름 전체 13초';
      try { v.load(); } catch (e) {}
      tryPlay();
      paint();
    });
    v.addEventListener('timeupdate', paint);
    v.addEventListener('loadedmetadata', paint);
    v.addEventListener('play', paint);
    v.addEventListener('pause', paint);
    paint();
    tryPlay();
  }

  /* ---------- 3-b. 클로징 브랜드 필름 (버튼으로 재생) ---------- */
  var cv = $('#hz-cta-video'), cplay = $('#hz-cta-play'), cfilm = $('#hz-cta-film');
  if (cv && cplay) {
    cplay.addEventListener('click', function () {
      try { cv.currentTime = 0; } catch (e) {}
      var pr = cv.play();
      if (pr && pr.then) pr.then(function () { cfilm.classList.add('is-playing'); }).catch(function () {});
      else cfilm.classList.add('is-playing');
    });
    cv.addEventListener('ended', function () { cfilm.classList.remove('is-playing'); });
  }

  /* ---------- 4. 직무 지도 매트릭스 ---------- */
  var ROLE = {
    chro: { v: '역할증대 Skill Grow — 직무는 남고 역할은 더 커집니다.', s: ['AI 분석을 경영 판단에 연결한다', '신뢰·갈등 조정 역량을 키운다', 'AI 윤리·거버넌스 체계를 세운다'], c: '코너스톤 과목 + Z-HRBP 전략 과목', cur: ['HR AI 전략 · 비즈니스 감각', '변화관리 · 전략적 사고 · 문제해결'] },
    hrbp: { v: '역할변화 Skill Upgrade — 직무는 남지만 하는 일이 달라집니다.', s: ['반복 업무를 AI 에이전트에 맡긴다', '데이터로 문제를 찾고 해법을 설계한다', '현업 리더의 조직 컨설팅을 맡는다'], c: 'Z-HRBP (조직설계 · 변화관리)', cur: ['AI 협업 조직설계 · 인력기획', 'AI 에이전트 · 데이터관리 · 문제해결'] },
    recruit: { v: '역할대체 Skill Replace — 반복·운영 업무가 AI로 대체되거나 통합됩니다.', s: ['AI로 대체될 업무를 먼저 정리한다', '스킬 기반 인재관리 체계로 전환한다', 'AI 교육설계 · 직무분석 역량을 쌓는다'], c: 'Z-HRM · Z-HRD (재설계 과목)', cur: ['HR 전략 · 제도 설계 · 직무분석', '스킬 기반 채용 · AI 교육설계'] },
    reward: { v: '역할대체 우세 — 6개 모델 중 3곳이 대체로 봅니다.', s: ['AI로 대체될 업무를 먼저 정리한다', '스킬 기반 인재관리 체계로 전환한다', '평가·보상을 AI 분석과 연결한다'], c: 'Z-HRM (평가·보상 설계)', cur: ['평가·보상 시스템 설계 · 임금 투명성', '스킬 기반 직무분석 · 평가'] },
    learning: { v: '역할대체 Skill Replace — 반복·운영 업무가 AI로 대체되거나 통합됩니다.', s: ['AI로 대체될 업무를 먼저 정리한다', '스킬 기반 인재관리 체계로 전환한다', 'AI 교육설계 · 직무분석 역량을 쌓는다'], c: 'Z-HRD (재설계 과목)', cur: ['스킬맵 기반 교육훈련 · 경력개발', 'AI 리터러시 교육 설계 · 개인화 학습경로'] },
    ops: { v: '역할변화 · 재설계 — 하는 일이 전면적으로 재설계됩니다.', s: ['반복 업무를 AI 에이전트에 맡긴다', '데이터로 문제를 찾고 해법을 설계한다', 'HR 서비스를 제품처럼 설계한다'], c: 'Z-HRBP (조직설계 · 변화관리)', cur: ['AI 에이전트 · 데이터관리', 'HR Analytics · 피플 데이터'] },
    labor: { v: '역할증대 Skill Grow — 6개 모델 모두 역할증대로 봅니다.', s: ['AI 분석을 경영 판단에 연결한다', '신뢰·갈등 조정 역량을 키운다', 'AI 윤리·거버넌스 체계를 세운다'], c: '코너스톤 과목 + Z-HRBP 전략 과목', cur: ['근로관계법 · AI 활용 규제', '변화관리 · 코칭 리더십'] },
    generalist: { v: '판정이 갈립니다 — 모델에 따라 역할대체로 보는 곳도 있습니다.', s: ['반복 업무를 AI 에이전트에 맡긴다', '데이터로 문제를 찾고 해법을 설계한다', '한 분야의 전문성으로 이동한다'], c: 'Z-HRBP 또는 Z-HRM 재설계 과목', cur: ['AI 협업 조직설계 · 인력기획', 'HR 전략 · 제도 설계'] }
  };
  var mx = $('#hz-mx');
  if (mx) {
    var mv = $('#hz-mx-v'), ms = $('#hz-mx-s'), mc = $('#hz-mx-c'), mcur = $('#hz-mx-cur');
    var rows = $$('tr[data-role]', mx);
    var paintRole = function (r) {
      var d = ROLE[r.getAttribute('data-role')];
      if (!d) return;
      rows.forEach(function (x) { x.classList.remove('is-on'); });
      r.classList.add('is-on');
      if (mv) mv.textContent = d.v;
      if (ms) ms.innerHTML = d.s.map(function (x) { return '<li>' + x + '</li>'; }).join('');
      if (mc) mc.textContent = d.c;
      if (mcur) mcur.innerHTML = d.cur.map(function (x) { return '<li>' + x + '</li>'; }).join('');
    };
    rows.forEach(function (r) {
      r.style.cursor = 'pointer';
      r.addEventListener('click', function () { paintRole(r); });
    });

    var chips = $$('[data-filter]');
    chips.forEach(function (ch) {
      ch.addEventListener('click', function () {
        chips.forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
        ch.setAttribute('aria-pressed', 'true');
        var f = ch.getAttribute('data-filter');
        if (f === 'all') {
          mx.classList.remove('is-filtered');
          $$('.hz-cell', mx).forEach(function (c) { c.classList.remove('hz-hit'); });
        } else {
          mx.classList.add('is-filtered');
          $$('.hz-cell', mx).forEach(function (c) {
            c.classList.toggle('hz-hit', c.classList.contains('hz-' + f));
          });
        }
      });
    });
  }

  /* ---------- 5. 직무 스펙트럼 ---------- */
  var posOut = $('#hz-pos-out');
  $$('#hz-ladder [data-pos]').forEach(function (b) {
    b.addEventListener('click', function () {
      var p = b.getAttribute('data-pos').split('|');
      $$('#hz-ladder [data-pos]').forEach(function (x) { x.classList.remove('is-on'); });
      b.classList.add('is-on');
      if (posOut) posOut.innerHTML = '<b>' + p[0] + '</b> · 6개 모델 중 <b>' + p[1] + '</b>이 역할대체로 판정 — ' + p[2];
    });
  });

  /* ---------- 5-b. 3초 HR 직무 진단 (8개 직무 판정) ---------- */
  var DT = {
    chro: {
      nm: 'CHRO',
      j: 'grow', jt: '역할증대', en: 'Skill Grow', meaning: '직무가 남고 역할이 더 커집니다.',
      count: '6개 모델 모두 역할증대·확대로 판정했습니다.',
      models: ['grow', 'grow', 'grow', 'grow', 'grow', 'grow'],
      ml: ['증대·확대', '증대·확대', '증대·확대', '증대·확대', '증대·확대', '증대·확대'],
      asis: '부서를 운영하고 결재하는 관리자',
      tobe: 'AI 분석을 경영 판단으로 바꾸는 인사 전략가',
      skills: ['AI 분석을 경영 판단에 연결한다', '신뢰·갈등 조정 역량을 키운다', 'AI 윤리·거버넌스 체계를 세운다'],
      code: 'Z-HRBP', track: 'HRBP 컨설턴트', course: '코너스톤 과목 + Z-HRBP 전략 과목',
      cur: ['HR AI 전략 · 비즈니스 감각', '변화관리 · 전략적 사고 · 문제해결'], anchor: 'hz-track-hrbp'
    },
    hrbp: {
      nm: 'HRBP',
      j: 'up', jt: '역할변화', en: 'Skill Upgrade', meaning: '직무는 남지만 하는 일이 바뀝니다.',
      count: '6개 모델 중 5곳이 역할변화로 판정했습니다.',
      models: ['up', 'grow', 'up', 'up', 'up', 'up'],
      ml: ['역할변화', '증대·AI보강', '역할변화', '역할변화', '역할변화', '변화·세분화'],
      asis: '현업의 요청을 받아 처리하는 실무 창구',
      tobe: '데이터로 문제를 찾고 조직을 설계하는 파트너',
      skills: ['반복 업무를 AI 에이전트에 맡긴다', '데이터로 문제를 찾고 해법을 설계한다', '현업 리더의 조직 컨설팅을 맡는다'],
      code: 'Z-HRBP', track: 'HRBP 컨설턴트', course: 'Z-HRBP 조직설계 · 변화관리',
      cur: ['AI 협업 조직설계 · 인력기획', 'AI 에이전트 · 데이터관리 · 문제해결'], anchor: 'hz-track-hrbp'
    },
    recruit: {
      nm: '채용 담당',
      j: 'rep', jt: '역할대체', en: 'Skill Replace', meaning: '반복·운영 업무가 AI로 대체되거나 통합됩니다.',
      count: '6개 모델 중 4곳이 역할대체로 판정했습니다.',
      models: ['rep', 'grow', 'rep', 'rep', 'grow', 'rep'],
      ml: ['대체·이관', '증대·AI보강', '대체·통합', '대체·통합', '증대·AI보강', '대체·통합'],
      asis: '공고·서류·면접을 직접 운영하는 담당자',
      tobe: '스킬 기반 채용과 AI 면접을 설계하는 사람',
      skills: ['AI로 대체될 업무를 먼저 정리한다', '스킬 기반 인재관리 체계로 전환한다', 'AI 교육설계 · 직무분석 역량을 쌓는다'],
      code: 'Z-HRM', track: 'HRM 전문가', course: 'Z-HRM · Z-HRD 재설계 과목',
      cur: ['HR 전략 · 제도 설계 · 직무분석', '스킬 기반 채용 · AI 교육설계'], anchor: 'hz-track-hrm'
    },
    reward: {
      nm: '총보상',
      j: 'rep', jt: '역할대체', en: 'Skill Replace', meaning: '반복·운영 업무가 AI로 대체되거나 통합됩니다.',
      count: '판정이 갈립니다 — 역할대체 3곳 · 역할증대 3곳. 이 페이지에서는 역할대체로 묶었습니다.',
      models: ['rep', 'grow', 'rep', 'rep', 'grow', 'grow'],
      ml: ['대체·이관', '역할증대', '대체·통합', '대체·분석', '증대·AI보강', '증대·AI보강'],
      asis: '연봉 조정과 평가 운영을 처리하는 담당자',
      tobe: '스킬·성과 데이터로 보상 제도를 설계하는 전문가',
      skills: ['AI로 대체될 업무를 먼저 정리한다', '스킬 기반 인재관리 체계로 전환한다', '평가·보상을 AI 분석과 연결한다'],
      code: 'Z-HRM', track: 'HRM 전문가 · 평가·보상 설계', course: 'Z-HRM 재설계 과목',
      cur: ['평가·보상 시스템 설계 · 임금 투명성', '스킬 기반 직무분석 · 평가'], anchor: 'hz-track-hrm'
    },
    learning: {
      nm: '교육·조직개발',
      j: 'rep', jt: '역할대체', en: 'Skill Replace', meaning: '반복·운영 업무가 AI로 대체되거나 통합됩니다.',
      count: '6개 모델 중 4곳이 역할대체로 판정했습니다.',
      models: ['rep', 'grow', 'rep', 'rep', 'up', 'rep'],
      ml: ['대체·분산', '증대·AI보강', '대체·통합', '대체·통합', '역할변화', '대체·통합'],
      asis: '교육 과정과 콘텐츠를 운영하는 담당자',
      tobe: '스킬맵으로 학습경로를 설계하는 HRD 컨설턴트',
      skills: ['AI로 대체될 업무를 먼저 정리한다', '스킬 기반 인재관리 체계로 전환한다', 'AI 교육설계 · 직무분석 역량을 쌓는다'],
      code: 'Z-HRD', track: 'HRD 컨설턴트', course: 'Z-HRD 재설계 과목',
      cur: ['스킬맵 기반 교육훈련 · 경력개발', 'AI 리터러시 교육 설계 · 개인화 학습경로'], anchor: 'hz-track-hrd'
    },
    ops: {
      nm: 'HR 운영·서비스',
      j: 'up', jt: '역할변화', en: 'Skill Upgrade', meaning: '직무는 남지만 하는 일이 바뀝니다.',
      count: '6개 모델 중 4곳이 재설계·변환, 1곳이 역할대체로 판정했습니다.',
      models: ['rep', 'grow', 'up', 'up', 'up', 'up'],
      ml: ['대체·이관', '증대·전환', '재설계·변환', '재설계·기술', '재설계·변환', '재설계·제품화'],
      asis: '행정·급여·근태를 처리하는 운영 담당자',
      tobe: 'HR 서비스를 AI 에이전트로 제품화하는 설계자',
      skills: ['반복 업무를 AI 에이전트에 맡긴다', '데이터로 문제를 찾고 해법을 설계한다', 'HR 서비스를 제품처럼 설계한다'],
      code: 'Z-HRBP', track: 'HRBP 컨설턴트', course: 'Z-HRBP 조직설계 · 변화관리',
      cur: ['AI 에이전트 · 데이터관리', 'HR Analytics · 피플 데이터'], anchor: 'hz-track-hrbp'
    },
    labor: {
      nm: '노사관계',
      j: 'grow', jt: '역할증대', en: 'Skill Grow', meaning: '직무가 남고 역할이 더 커집니다.',
      count: '6개 모델 모두 역할증대로 판정했습니다.',
      models: ['grow', 'grow', 'grow', 'grow', 'grow', 'grow'],
      ml: ['공유·지원', '역할증대', '증대·확대', '증대·AI보강', '증대·AI보강', '증대·집중'],
      asis: '근로관계 이슈를 처리하고 노조 대응을 맡는 담당자',
      tobe: 'AI 윤리·거버넌스와 갈등 조정을 설계하는 전문가',
      skills: ['AI 분석을 경영 판단에 연결한다', '신뢰·갈등 조정 역량을 키운다', 'AI 윤리·거버넌스 체계를 세운다'],
      code: 'Z-HRBP', track: 'HRBP 컨설턴트', course: '코너스톤 과목 + Z-HRBP 전략 과목',
      cur: ['근로관계법 · AI 활용 규제', '변화관리 · 코칭 리더십'], anchor: 'hz-track-hrbp'
    },
    generalist: {
      nm: 'HR 제너럴리스트',
      j: 'up', jt: '역할변화', en: 'Skill Upgrade', meaning: '직무는 남지만 하는 일이 바뀝니다.',
      count: '판정이 갈립니다 — 3곳 역할변화 · 2곳 역할대체 · 1곳 역할증대.',
      models: ['up', 'grow', 'rep', 'rep', 'up', 'up'],
      ml: ['역할변화', '증대·AI보강', '역할대체', '대체·전문화', '변화·통합', '변화·세분화'],
      asis: '채용부터 평가·교육까지 혼자 처리하는 HR 한 사람',
      tobe: '한 분야의 전문성으로 이동해 조직 문제를 해결하는 사람',
      skills: ['반복 업무를 AI 에이전트에 맡긴다', '데이터로 문제를 찾고 해법을 설계한다', '한 분야의 전문성으로 이동한다'],
      code: 'Z-HRBP', track: 'HRBP 컨설턴트', course: 'Z-HRBP 또는 Z-HRM 재설계 과목',
      cur: ['AI 협업 조직설계 · 인력기획', 'HR 전략 · 제도 설계'], anchor: 'hz-track-hrbp'
    }
  };
  var DMODELS = ['Wowledge', 'Bain', 'Deloitte', 'McKinsey', 'PwC', 'Gartner'];
  var diagPanel = $('#hz-diag-panel');
  if (diagPanel) {
    var dgVerdict = $('#hz-diag-verdict'), dgJ = $('#hz-diag-j'), dgEn = $('#hz-diag-en');
    var dgMeaning = $('#hz-diag-meaning'), dgCount = $('#hz-diag-count'), dgModels = $('#hz-diag-models');
    var dgMatch = $('#hz-diag-match'), dgTicks = $('#hz-diag-gticks'), dgDist = $$('.hz-ds');
    var dgAsis = $('#hz-diag-asis'), dgTobe = $('#hz-diag-tobe'), dgSkills = $('#hz-diag-skills');
    var dgCode = $('#hz-diag-code'), dgTrack = $('#hz-diag-track'), dgCourse = $('#hz-diag-course');
    var dgCur = $('#hz-diag-cur'), dgGo = $('#hz-diag-go'), dgNow = $('#hz-diag-now');
    var dgBtns = $$('.hz-diag__btn');
    var paintDiag = function (key, fromUser) {
      var d = DT[key];
      if (!d) return;
      if (dgNow && d.nm) dgNow.textContent = d.nm;
      dgBtns.forEach(function (b) {
        var on = b.getAttribute('data-diag') === key;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      dgVerdict.className = 'hz-diag__c hz-diag__c--verdict is-' + d.j;
      diagPanel.setAttribute('data-verdict', d.j);
      dgJ.textContent = d.jt;
      dgEn.textContent = d.en;
      dgMeaning.textContent = d.meaning;
      dgCount.textContent = d.count;
      var agree = 0;
      dgModels.innerHTML = d.models.map(function (m, i) {
        var on = m === d.j;
        if (on) agree++;
        return '<div class="hz-dmx__c hz-dmx__c--' + m + (on ? ' is-agree' : '') + '">' +
          '<span class="hz-dmx__n">' + DMODELS[i] + '</span>' +
          '<span class="hz-dmx__v"><i class="hz-dmx__dot"></i>' + d.ml[i] + '</span></div>';
      }).join('');
      if (dgMatch) dgMatch.textContent = agree;
      if (dgTicks) {
        var tk = '';
        for (var ti = 0; ti < 6; ti++) tk += '<i' + (ti < agree ? ' class="is-on"' : '') + '></i>';
        dgTicks.innerHTML = tk;
      }
      dgDist.forEach(function (s) {
        s.classList.toggle('is-on', s.getAttribute('data-diag') === key);
      });
      dgAsis.textContent = d.asis;
      dgTobe.textContent = d.tobe;
      dgSkills.innerHTML = d.skills.map(function (s) { return '<li>' + s + '</li>'; }).join('');
      dgCode.textContent = d.code;
      dgTrack.textContent = d.track;
      dgCourse.textContent = d.course;
      dgCur.innerHTML = d.cur.map(function (s) { return '<li>' + s + '</li>'; }).join('');
      if (dgGo) {
        dgGo.setAttribute('href', '#' + d.anchor);
        dgGo.setAttribute('aria-label', d.code + ' ' + d.track + ' 트랙으로 이동');
      }
      diagPanel.classList.remove('is-swap');
      void diagPanel.offsetWidth;
      diagPanel.classList.add('is-swap');
      if (fromUser && window.matchMedia && window.matchMedia('(max-width:859.98px)').matches) {
        var pr = diagPanel.getBoundingClientRect();
        if (pr.top < 72 || pr.top > window.innerHeight * 0.5) {
          var reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
          try { diagPanel.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); }
          catch (e) { diagPanel.scrollIntoView(); }
        }
      }
    };
    dgBtns.forEach(function (b) {
      b.addEventListener('click', function () { paintDiag(b.getAttribute('data-diag'), true); });
    });
    paintDiag('recruit', false);
  }

  /* ---------- 6. 아코디언 ---------- */
  $$('.hz-acc').forEach(function (acc) {
    var items = $$('.hz-acc__i', acc);
    var open = function (it, yes) {
      var btn = $('.hz-acc__b', it), c = $('.hz-acc__c', it);
      it.classList.toggle('is-open', yes);
      btn.setAttribute('aria-expanded', yes ? 'true' : 'false');
      c.style.maxHeight = yes ? (c.scrollHeight + 40) + 'px' : '0px';
    };
    items.forEach(function (it) {
      var btn = $('.hz-acc__b', it);
      open(it, btn.getAttribute('aria-expanded') === 'true');
      btn.addEventListener('click', function () {
        var isOpen = it.classList.contains('is-open');
        items.forEach(function (x) { open(x, false); });
        if (!isOpen) open(it, true);
      });
    });
    window.addEventListener('resize', function () {
      items.forEach(function (it) { if (it.classList.contains('is-open')) open(it, true); });
    });
  });

  /* ---------- 7. 등장 효과 ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    $$('.hz-rv').forEach(function (el) { io.observe(el); });
  } else {
    $$('.hz-rv').forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- 7-B. 마퀴(고객사 로고) lazy 이미지 — 섹션이 다가오면 한 번에 불러오기 ---------- */
  var mq = $('.z4-mq');
  if (mq) {
    var wakeMq = function () {
      $$('img[loading="lazy"]', mq).forEach(function (im) { im.loading = 'eager'; });
    };
    if ('IntersectionObserver' in window) {
      var mqio = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { wakeMq(); mqio.disconnect(); } });
      }, { rootMargin: '600px 0px' });
      mqio.observe(mq);
    } else {
      window.addEventListener('load', wakeMq);
    }
  }

  /* ---------- 8. 콘텐츠 보호 (복사·드래그·소스보기 차단) ---------- */
  var block = function (e) { e.preventDefault(); return false; };
  ['contextmenu', 'copy', 'cut', 'selectstart', 'dragstart'].forEach(function (t) {
    document.addEventListener(t, block, { passive: false });
  });
  document.addEventListener('keydown', function (e) {
    var k = (e.key || '').toLowerCase();
    var meta = e.ctrlKey || e.metaKey;
    if (e.key === 'F12') { e.preventDefault(); return; }
    if (meta && (k === 'c' || k === 'x' || k === 'u' || k === 's')) { e.preventDefault(); return; }
    if (e.ctrlKey && e.shiftKey && (k === 'i' || k === 'j' || k === 'c')) { e.preventDefault(); return; }
  }, true);
})();