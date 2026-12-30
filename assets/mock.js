'use strict';
const { tasks, sets, sources, rows } = Studio2;
const sourceIndex = (c) => c.source ?? [4, 4, 1, 2, 1, 4, 8, 5, 3, 6][idx] ?? 8;
const sourceURL = (i, time = sources[i][1]) =>
  'https://www.youtube.com/watch?v=' + sources[i][0] + '&t=' + time + 's';
const sourceLink = (i, time = sources[i][1]) =>
  '<a class="sourceLink" rel="noreferrer noopener" target="_blank" href="' +
  sourceURL(i, time) +
  '">' +
  icon('play') +
  fmt(time) +
  ' ↗</a>';
const sourceCard = (i) =>
  '<article class="videoItem"><div class="row"><b>' +
  sources[i][2] +
  '</b>' +
  sourceLink(i) +
  '</div><small>' +
  sources[i][3] +
  '</small><p>' +
  sources[i][4] +
  '</p></article>';
function library() {
  dialog(
    '영상 분석 노트',
    '<p>유튜브 6편의 공개 자동 자막과 설명을 검토했습니다. 영어 답변 4편에서 10개 구간을 골라 비교했고, 한국어 해설 2편은 영어 전사 오류가 많아 정성적으로만 참고했습니다. 시각을 누르면 외부 영상이 열립니다.</p>' +
      '<div class="advice"><b>말버릇만으로는 구분하기 어려웠습니다.</b><p>IH 미용실과 AL 회의 변경 사례에서 자막의 um·uh는 각각 9회였습니다. 전자는 여러 대안을 내고, 후자는 실행에 필요한 조건도 설명했습니다. 2.0은 대안과 조건을 나눠 살핍니다.</p></div>' +
      '<div class="videoGrid">' +
      sources.map((_, i) => sourceCard(i)).join('') +
      '</div>' +
      '<details><summary>영어 답변 구간 10개와 집계 방법</summary>' +
      rows
        .map(
          ([i, level, label, a, b, n, f, note]) =>
            '<div class="sampleNote"><b>' +
            level +
            ' · ' +
            label +
            '</b> ' +
            sourceLink(i, a) +
            '<p>' +
            fmt(a) +
            '–' +
            fmt(b) +
            ' · ' +
            n +
            '단어 · um/uh ' +
            f +
            '회</p><p>' +
            note +
            '</p></div>',
        )
        .join('') +
      '<p>시작 시각을 포함하고 끝 시각을 제외해 자막 행을 모았습니다. 대괄호 속 소리를 빼고 영어 철자와 단어 안의 아포스트로피를 세었습니다. 행 경계와 자동 인식 오차가 있어 실제 속도나 음향 측정값으로 쓰지 않습니다.</p></details>' +
      '<p class="desc">등급은 게시자가 붙인 설명입니다. 이 발화의 공식 등급을 확인하지 못했습니다. 영상을 학습 데이터로 사용하거나 성적을 보정하지 않았습니다. 비교 사례가 평가 기준을 대신하지 않습니다.</p>',
  );
  $('dialog').classList.add('wide');
  $('dialog').scrollTop = 0;
}
$('dialog').addEventListener('close', () => {
  if (!$('dialog').open) $('dialog').classList.remove('wide');
});
$('sources').onclick = library;
function connectCoach(c) {
  const ref = sourceIndex(c);
  if (c.hints?.length) {
    const confirmed = analysis.hintsConfirmed;
    $('coach')
      .querySelector('.signals')
      .insertAdjacentHTML(
        'afterend',
        '<div class="note">동음어·띄어쓰기 후보　<b>' +
          escapeHTML(c.hints.join(' · ')) +
          '</b><p>' +
          (confirmed
            ? '확인한 후보를 반영했습니다.'
            : '녹음을 듣고 실제로 말한 표현과 일치하면 확인하세요. 다르면 인식문을 수정하세요. 확인 전에는 등급 판단을 보류합니다.') +
          '</p><button class="tint" id="confirmCue">' +
          (confirmed ? '확인 취소' : '녹음과 일치합니다') +
          '</button></div>',
      );
    $('confirmCue').onclick = () => {
      analysis.hintsConfirmed = !confirmed;
      showCoach();
      if ($('save').disabled) {
        $('save').disabled = false;
        $('save').textContent = '기록 업데이트';
      }
    };
  }
  $('coach')
    .querySelector('.goals')
    .insertAdjacentHTML(
      'afterend',
      '<details class="comparison"><summary>비슷한 답변과 비교하기 · ' +
        sources[ref][2] +
        '</summary>' +
        sourceCard(ref) +
        '<p>이 사례의 등급은 채널의 설명입니다. 단어 수나 속도를 맞추기보다 설명 방식에 집중하세요.</p></details>',
    );
  if (!task) return;
  session.answers[task.id] = c.summary;
  $('coach').insertAdjacentHTML(
    'beforeend',
    '<div class="row endline"><small>이동 시 요약만 남습니다. 필요한 녹음은 먼저 저장하세요.</small><button id="coachNext" class="primary">' +
      nextLabel() +
      icon('next') +
      '</button></div>',
  );
  $('coachNext').onclick = advance;
  renderProgress();
}
const jumpTop = () => window.scrollTo({ top: 0, behavior: 'instant' });
function page(which) {
  for (const section of ['practice', 'overall', 'lobby']) show(section, section === which);
  show('progressBox', !!task && which === 'practice');
  if (which !== 'practice') {
    $('exam').setAttribute('aria-pressed', 'true');
    for (const n of ['free', 'read']) $(n).setAttribute('aria-pressed', 'false');
  }
  $('pageTitle').textContent =
    which === 'overall'
      ? '모의고사 결과'
      : which === 'lobby'
        ? '모의고사'
        : task
          ? session.name
          : '영어 말하기 연습';
  jumpTop();
}
function leave(action) {
  if (phase === 'live' || phase === 'load' || phase === 'wait') return;
  if (!clip || isDemo) {
    action();
    return;
  }
  dialog(
    '현재 녹음 닫기',
    '<p>이동하면 이 녹음과 인식문이 사라집니다. 필요한 파일은 지금 저장해 주세요.</p><div class="row endline"><a id="beforeLeave" download="Echo-recording.wav">' +
      icon('down') +
      '녹음 저장</a><button class="primary" id="leaveNow">계속 이동</button></div>',
  );
  $('beforeLeave').href = clip.url;
  $('leaveNow').onclick = () => {
    $('dialog').close();
    action();
  };
}
function standard(newMode) {
  if (!task && !$('practice').hidden && mode === newMode) return;
  leave(() => {
    reset();
    task = null;
    mode = newMode;
    if (idx < 0 && !custom[mode]) idx = 0;
    renderPrompt();
    page('practice');
  });
}
$('free').onclick = () => standard(2);
$('read').onclick = () => standard(1);
$('exam').onclick = () => leave(lobby);
function lobby() {
  reset();
  task = null;
  page('lobby');
  const r = session ? Studio2.aggregate(session.ids, session.answers) : null;
  $('lobby').innerHTML =
    (session
      ? '<div class="card keep row"><div><b>' +
        session.name +
        '</b><p class="sub">' +
        Object.keys(session.answers).length +
        ' / ' +
        session.ids.length +
        '문항 처리 · 이 창에서만 유지됩니다.</p></div><div class="actions"><button id="summaryBtn">결과 보기</button><button class="tint" id="resume">' +
        (r.complete ? '다시 연습' : '이어 하기') +
        '</button></div></div>'
      : '') +
    '<div class="choiceGrid"><article class="choice featured"><div class="row"><span class="eyebrow">QUICK CHECK</span>' +
    icon('mic') +
    '</div><h2>5문항 진단</h2><p>묘사부터 돌발 상황까지 한 번씩 답하고,<br>다음에 연습할 유형을 찾아보세요.</p><div class="tracks">' +
    ['묘사', '비교', '경험', '대안', '의견'].map((x) => '<span>' + x + '</span>').join('') +
    '</div><button class="primary" id="short">진단 시작' +
    icon('next') +
    '</button></article>' +
    '<article class="choice"><div class="row"><span class="eyebrow">FULL PRACTICE</span>' +
    icon('chat') +
    '</div><h2>15문항 모의고사</h2><p>한 주제를 여러 각도에서 답한 뒤<br>역할극과 사회 문제까지 이어 가세요.</p><div class="tracks"><span>자기소개</span><span>일상·경험</span><span>역할극</span><span>심화</span></div><button class="tint" id="full">모의고사 시작' +
    icon('next') +
    '</button></article></div>' +
    '<p class="examHelp">문항마다 녹음하거나 파일을 열 수 있습니다. 이동하면 녹음은 지워지고 이번 회차의 요약만 창을 닫을 때까지 남습니다.</p>' +
    '<div class="card insights"><div class="row"><h2>' +
    icon('spark') +
    '답변 비교 노트</h2><button id="allRefs" class="tint">영상 6편 보기' +
    icon('next') +
    '</button></div><p class="sub">문제 해결 역할극에서 대안을 말한 뒤 어떤 설명이 이어지는지 비교해 보세요.</p><div class="videoGrid">' +
    sourceCard(3) +
    sourceCard(5) +
    '</div><p class="desc">등급은 게시자의 설명입니다. 자동 자막을 참고한 학습용 사례로, 실제 시험 성적과 대조한 자료는 아닙니다.</p></div>';
  $('short').onclick = () => startSet('short');
  $('full').onclick = () => startSet('full');
  $('allRefs').onclick = library;
  if (session) {
    $('summaryBtn').onclick = summary;
    $('resume').onclick = () => {
      let i = session.ids.findIndex((id) => !session.answers[id]);
      openQuestion(i < 0 ? Math.max(0, session.ids.indexOf(r.weak[0])) : i);
    };
  }
}
function startSet(kind) {
  const start = () => {
    session = {
      ids: sets[kind],
      position: 0,
      answers: {},
      name: kind === 'short' ? '5문항 진단' : '15문항 모의고사',
    };
    openQuestion(0);
  };
  if (!session || !Object.keys(session.answers).length) return start();
  dialog(
    '새 회차 시작',
    '<p>새로 시작하면 이전 회차의 요약을 덮어씁니다. 현재 결과를 남기려면 먼저 보고서를 저장하세요.</p><div class="row endline"><button id="oldReport" class="tint">보고서 저장</button><button id="replace" class="primary">새로 시작</button></div>',
  );
  $('oldReport').onclick = exportSet;
  $('replace').onclick = () => {
    $('dialog').close();
    start();
  };
}
function nextLabel() {
  const more = session.ids.some((id) => id !== task.id && !session.answers[id]);
  if (!more) return '종합 결과';
  return analysis || session.answers[task.id] ? '다음 문항' : '건너뛰기';
}
function renderProgress() {
  if (!task) return;
  const p = session.position;
  $('progressBox').innerHTML =
    '<div class="row"><div><b>' +
    (p + 1) +
    ' / ' +
    session.ids.length +
    '</b>　' +
    task.title +
    '</div><div class="actions"><button id="toReview">중간 결과</button><button id="advance" class="tint">' +
    nextLabel() +
    icon('next') +
    '</button></div></div><div class="rail">' +
    session.ids
      .map(
        (id, i) =>
          '<i class="' +
          (p === i
            ? 'current'
            : session.answers[id]?.skip
              ? 'skipped'
              : session.answers[id]
                ? 'done'
                : '') +
          '"></i>',
      )
      .join('') +
    '</div>';
  $('advance').onclick = advance;
  $('toReview').onclick = () => leave(summary);
  $('advance').disabled = $('toReview').disabled = !['ready', 'idle'].includes(phase);
}
function openQuestion(i) {
  reset();
  session.position = i;
  task = tasks[session.ids[i]];
  mode = 2;
  idx = 0;
  renderPrompt();
  page('practice');
  renderProgress();
  $('hint').textContent = '문항당 최대 3분 · 파일을 끌어다 놓아도 돼요.';
  $('retry').onclick = () => {
    reset();
    renderProgress();
  };
}
function advance() {
  if (!task || !['idle', 'ready'].includes(phase)) return;
  if (!session.answers[task.id])
    session.answers[task.id] = { id: task.id, skip: true, band: '건너뜀' };
  const next = session.ids.findIndex((id) => !session.answers[id]);
  if (next === -1) summary();
  else openQuestion(next);
}
function summary() {
  reset();
  task = null;
  page('overall');
  const r = Studio2.aggregate(session.ids, session.answers),
    label = r.complete ? '종합 예상 범위' : '진행 중';
  const totalSec = Object.values(session.answers).reduce((n, v) => n + (v.duration || 0), 0);
  $('overall').innerHTML =
    '<div class="card"><div class="row"><h2>' +
    session.name +
    '</h2><button class="tint" id="saveSet">' +
    icon('down') +
    '보고서 저장</button></div><div class="estimate"><div><small>' +
    label +
    ' · 연습용</small><strong>' +
    r.band +
    '</strong></div><div><p>' +
    r.note +
    '</p><small>공식 등급이나 합격 확률이 아닙니다. 준비 문항은 제외합니다.</small></div></div>' +
    '<div class="stats">' +
    metric('분석 가능', r.valid + ' / ' + r.total, '', '준비 문항 제외') +
    metric('과제와 연결 단서', r.developed, '개', '문항 기준') +
    metric('유형 수', r.skills.length, '개', '분석 가능 유형') +
    metric('총 발화', fmt(totalSec), '', '준비 문항 포함') +
    '</div>' +
    '<p>시간 표현　' +
    (r.dates.join(' · ') || '확인 전') +
    '</p>' +
    (r.weak.length
      ? '<div class="advice"><b>먼저 연습할 문항</b><p>' +
        tasks[r.weak[0]].title +
        ' · ' +
        tasks[r.weak[0]].ih +
        '</p><button id="againWeak" class="tint">이 문항 연습' +
        icon('next') +
        '</button></div>'
      : '') +
    '<details><summary>종합 범위는 어떻게 정하나요?</summary><p>준비 문항을 제외한 문항 중 75% 이상에서 분석 가능한 답변이 있고 세 유형 이상에 답해야 범위를 표시합니다. 질문의 핵심 단서와 연결 표현 두 종류 이상, 서로 다른 단어 수를 확인합니다. 상위 범위는 비교·경험·대안에서 모두 이 조건이 보이고 세 시간대 표현, 문항별 세부 설명이 여러 답변에서 관찰될 때만 표시됩니다.</p><p>이는 앱의 연습 규칙이며 공식 기준점이 아닙니다. 특정 표현을 나열해도 높은 결과가 나올 수 있습니다. 내용의 정확성, 문법과 발음, 논리적 전개는 직접 확인하세요.</p></details></div>' +
    '<div class="card breakdown"><div class="row"><h2>문항별 복습</h2><button id="backLobby">모의고사 홈</button></div>' +
    session.ids
      .map((id, i) => {
        const t = tasks[id],
          a = session.answers[id];
        return (
          '<div class="reviewRow"><div><b>' +
          String(i + 1).padStart(2, '0') +
          '　' +
          t.title +
          '</b><small>' +
          t.type +
          ' · ' +
          (a?.band || '답변 전') +
          '</small><p>' +
          (r.repeats.includes(id)
            ? '동일한 인식문으로 종합에서 제외했습니다.'
            : !a || a.skip
              ? t.ih
              : a.flags.length
                ? a.flags.join(' · ')
                : a.missing.length
                  ? '다시 확인할 부분 · ' + a.missing.join(', ')
                  : t.al) +
          '</p></div><div class="actions">' +
          sourceLink(t.source) +
          '<button data-redo="' +
          i +
          '" class="tint">' +
          (a && !a.skip ? '재도전' : '답변하기') +
          '</button></div></div>'
        );
      })
      .join('') +
    '</div>';
  $('saveSet').onclick = exportSet;
  $('backLobby').onclick = lobby;
  if ($('againWeak')) $('againWeak').onclick = () => openQuestion(session.ids.indexOf(r.weak[0]));
  document
    .querySelectorAll('[data-redo]')
    .forEach((b) => (b.onclick = () => openQuestion(+b.dataset.redo)));
}
function exportSet() {
  const r = Studio2.aggregate(session.ids, session.answers);
  const text = [
    'Echo OPIc Studio 2.0 · ' + session.name,
    '연습용 예상 범위 · ' + r.band,
    r.note,
    '분석 가능 ' +
      r.valid +
      '/' +
      r.total +
      ' · 과제와 연결 단서 ' +
      r.developed +
      ' · 시간 표현 ' +
      (r.dates.join(', ') || '미확인'),
    '앱의 규칙 기반 추정이며 공식 성적과 대조해 검증하지 않았습니다.',
  ];
  session.ids.forEach((id, i) => {
    const a = session.answers[id],
      t = tasks[id];
    text.push('', i + 1 + '. ' + t.title + ' · ' + (a?.band || '미응답'), t.q);
    if (r.repeats.includes(id)) text.push('동일한 인식문으로 종합에서 제외');
    if (a?.flags?.length) text.push(a.flags.join(' · '));
    if (a && !a.skip)
      text.push(
        a.duration + '초 · ' + a.words + '단어 · 긴 쉼 ' + a.pauses + '회',
        '확인할 표현 · ' + (a.missing.join(', ') || '누락 단서 없음'),
      );
    text.push(
      'IH 연습 · ' + t.ih,
      'AL 연습 · ' + t.al,
      t.example,
      '참고 · ' + sources[t.source][2] + ' ' + sourceURL(t.source),
    );
  });
  const link = document.createElement('a');
  link.download = 'Echo-2-report-' + Date.now() + '.txt';
  link.href = URL.createObjectURL(
    new Blob(['\uFEFF', text.join('\r\n')], { type: 'text/plain;charset=utf-8' }),
  );
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 20000);
}
document.querySelector('h1').id = 'pageTitle';
lobby();
