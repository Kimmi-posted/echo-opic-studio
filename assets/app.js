'use strict';
const $ = (id) => document.getElementById(id),
  show = (id, yes) => ($(id).hidden = !yes);
const icons = {
  lock: 'M6 10H18Q20 10 20 12V20Q20 22 18 22H6Q4 22 4 20V12Q4 10 6 10ZM7 10V7a5 5 0 0110 0v3M12 15v2',
  history: 'M3 4v6h6M3 10a9 9 0 119 11 9 9 0 01-7-3M12 7v5l3 2',
  help: 'M22 12a10 10 0 11-20 0 10 10 0 0120 0M9 9a3 3 0 116 0c0 2-3 2-3 5M12 17v.3',
  book: 'M12 6Q8 3 2 5V20Q8 18 12 21Q16 18 22 20V5Q16 3 12 6V21',
  chat: 'M20 15a3 3 0 01-3 3H9L3 22V7a3 3 0 013-3h11a3 3 0 013 3zM8 9h7M8 13h5',
  pen: 'M4 16L17 3a2 2 0 013 0l1 1a2 2 0 010 3L8 20l-5 1zM15 5l4 4',
  next: 'M4 12h16M14 6l6 6-6 6',
  volume: 'M3 9H7L12 4V20L7 15H3zM16 8Q20 12 16 16M19 5Q25 12 19 19',
  mic: 'M9 5a3 3 0 016 0v7a3 3 0 01-6 0zM5 10v2a7 7 0 0014 0v-2M12 19v3M9 22h6',
  upload: 'M4 15v4a2 2 0 002 2h12a2 2 0 002-2v-4M12 16V3M6 9l6-6 6 6',
  down: 'M4 16v3a2 2 0 002 2h12a2 2 0 002-2v-3M12 3v13M6 10l6 6 6-6',
  play: 'M6 4l13 8-13 8z',
  stop: 'M5 5h14v14H5z',
  close: 'M6 6l12 12M18 6L6 18',
  spark: 'M10 3Q11 12 19 13Q11 14 10 22Q9 14 1 13Q9 12 10 3zM19 2v6M16 5h6',
  again: 'M3 4v6h6M3 10a9 9 0 119 11 9 9 0 01-8-4',
};
function icon(n) {
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + icons[n] + '"/></svg>';
}
document
  .querySelectorAll('[data-icon]')
  .forEach((b) => b.insertAdjacentHTML('afterbegin', icon(b.dataset.icon)));
const bundled = document.body.hasAttribute('data-bundled');
$('sample').hidden = !bundled;
const prompts = [
  [
    '동네 공원',
    'My favorite place is a small park near my home. I usually go there after work. I like it because the walk helps me relax.',
    'Tell me about a park you often visit. What does it look like, and what do you usually do there?',
    '위치와 풍경을 묘사했나요?',
    '평소 공원에서 하는 일을 구체적으로 말했나요?',
  ],
  [
    '우리 집',
    'I live in a quiet neighborhood. My favorite room is the kitchen because it gets plenty of sunlight. On weekends, I make coffee there and sit by the window.',
    'Describe the place where you live. Which room do you like the most, and why?',
    '집의 모습과 주변 환경을 설명했나요?',
    '좋아하는 공간에서 보내는 시간을 예로 들었나요?',
  ],
  [
    '기억에 남는 여행',
    'Last summer, I took a train to the coast. It rained all day, so we ended up in a tiny bookstore. That was actually the best part of the trip.',
    'Tell me about a trip that did not go as planned. What happened, and how did you feel about it?',
    '원래 계획과 실제 상황을 비교했나요?',
    '문제가 생긴 뒤의 행동과 감정을 이야기했나요?',
  ],
  [
    '음악 감상',
    'I used to listen to loud music on the bus. These days, I prefer something softer. It helps me clear my head before I get to work.',
    'How has your taste in music changed over time? Give me an example of what you listened to then and what you prefer now.',
    '과거와 현재의 취향을 비교했나요?',
    '취향이 달라진 이유나 계기를 덧붙였나요?',
  ],
  [
    '단골 카페',
    'There is a little coffee shop across the street. The owner remembers my order, and she always asks about my day. That makes me feel at home.',
    'Think about your favorite café. What makes it special? Tell me about something that happened there recently.',
    '특별한 점을 한 가지 소개했나요?',
    '최근의 한 장면을 과거형으로 설명했나요?',
  ],
  [
    '주말 일상',
    'On Saturday mornings, I usually go for a run along the river. If the weather is nice, I call a friend and we grab lunch together.',
    'Walk me through a typical weekend. What do you do differently when the weather is bad?',
    '하루의 순서를 따라 이야기했나요?',
    '날씨에 따라 달라지는 점을 설명했나요?',
  ],
  [
    '영화 관람',
    'A few weeks ago, I watched a comedy with my sister. We laughed so hard that we missed the next line. We still talk about that scene.',
    'Tell me about a movie you watched recently. What scene do you remember most clearly, and why?',
    '누구와 어떤 영화를 봤는지 말했나요?',
    '기억에 남는 장면과 그 이유를 설명했나요?',
  ],
  [
    '예약 변경 · 역할극',
    'Hi, I booked a table for two this Friday. Something came up at work. Could we move our reservation to Saturday evening instead?',
    'You cannot make it to a dinner reservation. Call the restaurant, explain the situation, and suggest two possible alternatives.',
    '전화하듯 인사하고 예약 정보를 말했나요?',
    '변경 이유와 두 가지 대안을 제시했나요?',
  ],
  [
    '호텔 문의 · 역할극',
    'Hello, I am planning a short trip next month. Do you have any rooms with a view of the ocean? I would also like to know if breakfast is included.',
    'You want to book a hotel for a weekend. Call the front desk and ask three or four questions before you decide.',
    '여행 일정과 원하는 객실을 밝혔나요?',
    '요금이나 조식 등 서로 다른 항목을 세 가지 이상 물었나요?',
  ],
  [
    '분실물 · 역할극',
    'I think I left my glasses on the bus this morning. They are in a brown case with a silver button. Could you let me know if anyone turns them in?',
    'You left something important on a bus. Call the bus company. Describe the item and ask how you can get it back.',
    '이용 시간과 잃어버린 물건의 특징을 말했나요?',
    '찾는 방법이나 연락 방법을 물어봤나요?',
  ],
];
const defaults = ['질문의 핵심에 답했나요?', '구체적인 상황이나 예시를 덧붙였나요?'];
let task = null,
  session = null;
let mode = 1,
  idx = 0,
  custom = {},
  phase = 'idle',
  clip = null,
  analysis = null,
  job = 0,
  engine = null,
  loaded = false,
  pending = null,
  utter = null,
  activeRec = null,
  isDemo = false;
const tokens = (s) =>
  s
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .match(/[a-z]+(?:'[a-z]+)*/g) || [];
const escapeHTML = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const topic = () => (task ? task.title : idx === -1 ? '직접 입력' : prompts[idx][0]),
  promptText = () => (task ? task.q : idx === -1 ? custom[mode] : prompts[idx][mode]);
const checks = () =>
  task
    ? [task.la + '에 대해 설명했나요?', task.lb + '에 관한 내용도 말했나요?']
    : idx === -1
      ? defaults
      : prompts[idx].slice(3);
const fmt = (t) =>
  String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(Math.floor(t % 60)).padStart(2, '0');
const error = (msg) => {
  $('alert').textContent = msg;
  show('alert', !!msg);
};
function dialog(name, html) {
  $('dialogTitle').textContent = name;
  $('dialogBody').innerHTML = html;
  $('dialog').showModal();
}
$('close').onclick = () => $('dialog').close();
$('help').onclick = () =>
  dialog(
    '사용 방법',
    '<h3>1. 연습 방식을 고르세요</h3><p>모의고사는 5문항 또는 15문항을 고르고 문항별로 녹음합니다. 다음으로 넘어가면 요약만 이 창에 남으므로 필요한 녹음은 먼저 저장하세요. 창을 닫으면 회차가 사라집니다. 따라 읽기에서는 예문을 고르거나 영어 원문을 직접 입력하세요. 자유 답변에서는 질문을 듣고 영어로 대답하세요. 예시 듣기는 PC의 영어 음성을 사용합니다.</p><h3>2. 녹음하거나 파일을 여세요</h3><p>마이크를 허용한 뒤 녹음하거나 WAV, MP3, M4A 등 브라우저에서 지원하는 파일을 끌어다 놓으세요. 최대 3분, 60MB입니다. 이어폰을 쓰면 예시 음성이나 주변 소리가 덜 섞입니다.</p><h3>3. 다시 들어 보세요</h3><p>단어를 누르면 해당 구간을 듣고 발음 기호를 확인할 수 있어요. 단어 위치는 추정값입니다. 이름, 억양, 연음, 소음에 따라 인식 결과가 달라집니다. 발음이나 시험 등급을 확정하는 검사가 아닙니다.</p><h3>개인정보와 저장</h3><p>분석에 인터넷이나 계정이 필요 없습니다. 녹음은 이 페이지의 메모리에서 처리하며, 다시 연습하거나 창을 닫으면 이곳에서 사라집니다. 녹음 저장은 파일로 내려받고, 기록 저장은 요약 수치만 이 브라우저에 보관합니다. 파일을 옮길 때는 assets 폴더도 함께 옮겨 주세요.</p>',
  );
function renderPrompt() {
  const read = mode === 1;
  for (const key of ['topics', 'next', 'edit']) show(key, !task);
  show('taskTitle', !!task);
  $('taskTitle').textContent = task?.title || '';
  show('sample', bundled && !task);
  $('exam').setAttribute('aria-pressed', !!task);
  $('read').setAttribute('aria-pressed', read);
  $('free').setAttribute('aria-pressed', !read && !task);
  $('promptType').textContent = task
    ? 'QUESTION ' + String(session.position + 1).padStart(2, '0') + '   /   ' + task.type
    : read
      ? 'READ ALOUD'
      : 'SPEAK FREELY';
  $('listen').innerHTML = icon('volume') + (read ? '예시 듣기' : '질문 듣기');
  $('topics').innerHTML =
    prompts.map((p, i) => '<option value="' + i + '">' + p[0] + '</option>').join('') +
    (custom[mode] ? '<option value="-1">직접 입력</option>' : '');
  $('topics').value = idx;
  $('script').textContent = promptText();
  $('script').classList.toggle('long', promptText().length > 200);
  $('script').scrollTop = 0;
  $('count').textContent = read
    ? tokens(promptText()).length + '단어'
    : task
      ? '문항별 연습'
      : 'IH · AL 피드백';
  $('sample').innerHTML = icon('play') + (read ? '예시 녹음으로 체험' : '예상 등급 체험');
  const tips = read
    ? [
        ['먼저 듣기', '예시를 듣고 어떤 단어가 크고 또렷하게 들리는지 짚어 보세요.'],
        ['의미 단위로 읽기', '한 단어씩 끊기보다 짧은 구절을 한 호흡에 이어 읽어 보세요.'],
        ['다시 비교하기', '분석 후 표시된 단어를 눌러 내 목소리와 예시를 비교해 보세요.'],
      ]
    : [
        [
          '예상 등급과 목표별 피드백',
          '즉흥 답변을 녹음하면 연습용 등급 범위와 IH·AL 목표별 연습법을 볼 수 있어요.',
        ],
        ['첫 번째 확인', checks()[0]],
        ['두 번째 확인', checks()[1]],
      ];
  $('points').innerHTML = tips
    .map(([a, b], i) => '<div><b><i>' + (i + 1) + '</i>' + a + '</b><p>' + b + '</p></div>')
    .join('');
}
function change(m, i) {
  if (m === mode && i === idx) return;
  reset();
  mode = m;
  idx = i;
  renderPrompt();
}
$('read').onclick = () => change(1, idx === -1 && mode !== 1 ? 0 : idx);
$('free').onclick = () => change(2, idx === -1 && mode !== 2 ? 0 : idx);
$('topics').onchange = () => change(mode, Number($('topics').value));
$('next').onclick = () => change(mode, (idx + 1) % prompts.length);
$('edit').onclick = () => {
  dialog(
    mode === 1 ? '읽을 영어 원문' : '자유 답변 질문',
    '<p>영문으로 최대 450단어까지 입력하세요. 숫자는 읽는 대로 영어로 풀어 써 주세요. 적용하면 현재 녹음이 초기화됩니다.</p><textarea lang="en" id="newPrompt" maxlength="5000" placeholder="여기에 영어 문장을 입력하세요."></textarea><div class="row"><small id="validation"></small><button class="primary" id="apply">적용하기</button></div>',
  );
  $('newPrompt').value = promptText();
  $('newPrompt').select();
  $('apply').onclick = () => {
    let s = $('newPrompt').value.trim(),
      n = tokens(s).length;
    if (!n || n > 450 || /\d|[가-힣]/.test(s)) {
      $('validation').textContent = '숫자 없이 영어 1~450단어로 입력해 주세요.';
      return;
    }
    reset();
    custom[mode] = s;
    idx = -1;
    renderPrompt();
    $('dialog').close();
  };
};
let speakID = 0;
const exampleVoice = new Audio();
function stopSpeak() {
  ++speakID;
  utter = null;
  exampleVoice.pause();
  if (window.speechSynthesis) speechSynthesis.cancel();
  $('listen').innerHTML = icon('volume') + (mode === 1 ? '예시 듣기' : '질문 듣기');
}
async function speak(text, main = false) {
  stopSpeak();
  pause();
  error('');
  const id = speakID;
  try {
    if (bundled) await loadScript('voices');
    if (id !== speakID) return;
    if (bundled && Object.hasOwn(window.clips, text)) {
      exampleVoice.src = 'data:audio/wav;base64,' + window.clips[text];
      exampleVoice.playbackRate = +$('rate').value;
      exampleVoice.onended = () => {
        if (id === speakID) stopSpeak();
      };
      utter = exampleVoice;
      if (main) $('listen').innerHTML = icon('stop') + '듣기 중지';
      await exampleVoice.play();
      return;
    }
  } catch (e) {
    if (id !== speakID) return;
    stopSpeak();
  }
  const v = window.speechSynthesis
    ?.getVoices()
    .filter((v) => v.localService && /^en[-_]/i.test(v.lang));
  if (!v?.length) {
    error(
      'PC에서 영어 읽기 음성을 찾지 못했습니다. Windows 언어 설정에서 영어 음성 팩을 설치한 후 다시 열어 주세요.',
    );
    return;
  }
  const u = (utter = new SpeechSynthesisUtterance(text));
  u.voice = v.find((i) => i.lang === 'en-US') || v[0];
  u.lang = u.voice.lang;
  u.rate = +$('rate').value;
  if (main) $('listen').innerHTML = icon('stop') + '듣기 중지';
  u.onend = u.onerror = (e) => {
    if (utter === u) {
      if (e.error) error('예시 재생에 실패했습니다. PC의 영어 음성 설정을 확인하세요.');
      stopSpeak();
    }
  };
  speechSynthesis.speak(u);
}
window.speechSynthesis?.getVoices();
$('listen').onclick = () => (utter ? stopSpeak() : speak(promptText(), true));

const player = $('audio');
let endPoint = Infinity,
  frame = null;
function pause() {
  player.pause();
  cancelAnimationFrame(frame);
  endPoint = Infinity;
}
function playPart(a, b, speed = 1) {
  stopSpeak();
  pause();
  player.currentTime = Math.max(0, a);
  player.playbackRate = speed;
  endPoint = b;
  player.play().catch((e) => {
    if (e.name !== 'AbortError') error('재생할 수 없습니다. 위의 재생 막대를 이용해 주세요.');
  });
  function tick() {
    if (player.currentTime >= endPoint) pause();
    else if (!player.paused) frame = requestAnimationFrame(tick);
  }
  frame = requestAnimationFrame(tick);
}
player.onplay = () => stopSpeak();
player.onpause = () => {
  if (player.paused) {
    endPoint = Infinity;
    cancelAnimationFrame(frame);
  }
};
$('slow').onclick = () => playPart(0, Infinity, 0.8);
function wave(values) {
  const canvas = $('wave'),
    ctx = canvas.getContext('2d'),
    n = 83;
  ctx.clearRect(0, 0, 940, 136);
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const x = 7 + (926 * i) / (n - 1),
      p = i / (n - 1),
      z = Math.sin(Math.PI * p) ** 1.3;
    let h =
      2 +
      z *
        (6 +
          41 * Math.pow(Math.abs(Math.sin(i * 0.41) * Math.cos(i * 0.126)), 1.6) +
          9 * Math.sin(i * 2.6) ** 2);
    if (values)
      h = 2 + Math.min(60, Math.abs(values[Math.floor(p * (values.length - 1))] - 128) * 1.7);
    ctx.strokeStyle = 'rgba(166,247,207,' + (0.38 + 0.62 * z) + ')';
    ctx.beginPath();
    ctx.moveTo(x, 68 - h);
    ctx.lineTo(x, 68 + h);
    ctx.stroke();
  }
}
function state(s) {
  phase = s;
  const idle = s === 'idle',
    live = s === 'live',
    wait = s === 'wait',
    ready = s === 'ready',
    busy = wait || live || s === 'load',
    has = !!clip;
  for (const id of ['edit', 'next', 'read', 'free', 'topics', 'sample']) $(id).disabled = busy;
  for (const key of ['exam', 'sources', 'advance', 'toReview']) if ($(key)) $(key).disabled = busy;
  $('listen').disabled = busy;
  $('booth').classList.toggle('live', live);
  show('recordFace', !has);
  show('playback', has);
  show('controls', !wait);
  show('record', idle || s === 'load');
  $('record').disabled = !idle;
  show('upload', idle || s === 'load');
  $('upload').disabled = !idle;
  for (const id of ['stop', 'cancel']) show(id, live);
  show('retry', ready);
  show('reanalyze', ready && !analysis);
  show('intro', !has);
  show('waiting', wait);
  show('result', ready && !!analysis);
  $('status').textContent = {
    idle: '녹음 대기',
    load: '준비 중',
    live: '녹음 중',
    wait: '음성 분석 중',
    ready: analysis ? '분석 완료' : '녹음 확인',
  }[s];
  $('timeLimit').textContent = has ? fmt(clip.duration) : '최대 3분';
  $('hint').textContent = live
    ? '말하기를 마치면 녹음 종료를 눌러 주세요.'
    : has
      ? isDemo
        ? '합성 음성으로 만든 연습 예시입니다.'
        : '다시 연습하거나 주제를 바꾸면 녹음이 초기화돼요.'
      : '녹음 파일을 여기에 끌어다 놓아도 돼요.';
}
function reset() {
  ++job;
  pause();
  stopSpeak();
  error('');
  analysis = null;
  isDemo = false;
  if (clip) {
    URL.revokeObjectURL(clip.url);
    player.removeAttribute('src');
    player.load();
    clip = null;
  }
  player.ontimeupdate = null;
  $('result').replaceChildren();
  $('clock').textContent = '00:00';
  wave();
  state('idle');
}
$('retry').onclick = reset;
$('record').onclick = async () => {
  if (phase !== 'idle') return;
  reset();
  state('load');
  let stream, ac;
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      audio: { channelCount: 1, noiseSuppression: true, echoCancellation: true },
    });
    ac = new AudioContext();
    const analyser = ac.createAnalyser();
    analyser.fftSize = 1024;
    ac.createMediaStreamSource(stream).connect(analyser);
    const rec = new MediaRecorder(stream),
      chunks = [],
      buf = new Uint8Array(analyser.fftSize);
    const r = (activeRec = { rec, stream, ac, cancel: false });
    rec.ondataavailable = (e) => {
      if (e.data.size) chunks.push(e.data);
    };
    rec.onerror = () => {
      r.failed = true;
      endRecording(true);
    };
    rec.onstop = () => {
      activeRec = null;
      clearTimeout(r.limit);
      cancelAnimationFrame(r.anim);
      stream.getTracks().forEach((t) => t.stop());
      ac.close().catch(() => {});
      if (r.cancel || r.failed) {
        reset();
        if (r.failed) error('녹음이 중단됐습니다. 마이크 연결을 확인해 주세요.');
        return;
      }
      prepare(new Blob(chunks, { type: rec.mimeType }), '내 녹음', true);
    };
    rec.start(1000);
    state('live');
    const start = performance.now();
    r.limit = setTimeout(() => endRecording(false), 180000);
    function tick() {
      const sec = (performance.now() - start) / 1000;
      $('clock').textContent = fmt(Math.min(sec, 180));
      analyser.getByteTimeDomainData(buf);
      wave(buf);
      r.anim = requestAnimationFrame(tick);
    }
    tick();
  } catch (e) {
    stream?.getTracks().forEach((t) => t.stop());
    ac?.close();
    activeRec = null;
    reset();
    error(
      e.name === 'NotAllowedError'
        ? '마이크 권한이 꺼져 있습니다. 브라우저에서 마이크를 허용하거나 녹음 파일을 열어 주세요.'
        : '마이크에 접근할 수 없습니다. 장치 연결을 확인하거나 Chrome 또는 Edge에서 파일을 열어 주세요.',
    );
  }
};
function endRecording(cancel) {
  let r = activeRec;
  if (!r || r.rec.state === 'inactive') return;
  r.cancel = cancel;
  r.rec.stop();
  state('load');
}
$('stop').onclick = () => endRecording(false);
$('cancel').onclick = () => endRecording(true);
window.addEventListener('pagehide', () => {
  activeRec?.stream.getTracks().forEach((t) => t.stop());
  stopSpeak();
});
$('upload').onclick = () => $('file').click();
$('file').onchange = (e) => {
  const f = e.target.files[0];
  if (f) prepare(f, f.name);
  e.target.value = '';
};
window.ondragover = (e) => {
  e.preventDefault();
  if (!$('practice').hidden && phase === 'idle') $('booth').classList.add('drag');
};
window.ondragleave = () => $('booth').classList.remove('drag');
window.ondrop = (e) => {
  e.preventDefault();
  if ($('practice').hidden) return;
  $('booth').classList.remove('drag');
  if (phase === 'idle' && e.dataTransfer.files[0]) {
    const f = e.dataTransfer.files[0];
    prepare(f, f.name);
  } else if (phase === 'ready') error('새 파일을 열려면 녹음을 저장한 뒤 다시 연습을 눌러 주세요.');
};
const scripts = new Map();
function loadScript(src) {
  if (!scripts.has(src))
    scripts.set(
      src,
      new Promise((ok, no) => {
        let el = document.createElement('script');
        el.src = 'assets/' + src + '.js';
        el.onload = ok;
        el.onerror = () => {
          scripts.delete(src);
          no(Error('assets 폴더의 ' + src + '.js 파일을 찾지 못했습니다.'));
        };
        document.body.append(el);
      }),
    );
  return scripts.get(src);
}
$('sample').onclick = async () => {
  reset();
  idx = mode === 1 ? 0 : 2;
  renderPrompt();
  state('load');
  isDemo = true;
  try {
    await loadScript(mode === 1 ? 'example' : 'story');
    await prepare(
      new Blob(
        [
          Uint8Array.from(atob(mode === 1 ? window.sampleWav : window.storyWav), (c) =>
            c.charCodeAt(0),
          ),
        ],
        { type: 'audio/wav' },
      ),
      '예시 녹음 · 합성 음성',
    );
  } catch (e) {
    reset();
    error(e.message);
  }
};
function wav(x) {
  const h = new DataView(new ArrayBuffer(44 + 2 * x.length));
  function text(offset, t) {
    [...t].forEach((c, i) => h.setUint8(offset + i, c.charCodeAt(0)));
  }
  text(0, 'RIFF');
  h.setUint32(4, 36 + x.length * 2, true);
  text(8, 'WAVEfmt ');
  h.setUint32(16, 16, true);
  h.setUint16(20, 1, true);
  h.setUint16(22, 1, true);
  h.setUint32(24, 16000, true);
  h.setUint32(28, 32000, true);
  h.setUint16(32, 2, true);
  h.setUint16(34, 16, true);
  text(36, 'data');
  h.setUint32(40, 2 * x.length, true);
  for (let i = 0; i < x.length; i++)
    h.setInt16(44 + i * 2, Math.min(1, Math.max(-1, x[i])) * 32767, true);
  return new Blob([h.buffer], { type: 'audio/wav' });
}
async function prepare(file, name, recorded = false) {
  pause();
  stopSpeak();
  error('');
  state('load');
  try {
    if (file.size > 60 * 1024 ** 2) throw Error('60MB 이하의 파일을 열어 주세요.');
    const context = new OfflineAudioContext(1, 1, 16000);
    const buf = await context.decodeAudioData(await file.arrayBuffer());
    if (!recorded && buf.duration > 180.05)
      throw Error('녹음이 3분을 넘습니다. 연습할 구간을 3분 이내로 잘라 주세요.');
    if (buf.duration < 0.5) throw Error('녹음이 너무 짧습니다. 한 문장 이상 녹음해 보세요.');
    const x = new Float32Array(Math.min(buf.length, 16000 * 180));
    for (let c = 0; c < buf.numberOfChannels; c++) {
      const a = buf.getChannelData(c);
      for (let i = 0; i < x.length; i++) x[i] += a[i] / buf.numberOfChannels;
    }
    clip = { x, duration: x.length / 16000, url: URL.createObjectURL(wav(x)) };
    player.src = clip.url;
    $('filename').textContent = name;
    $('download').href = clip.url;
    $('download').download = 'Echo-' + Date.now() + '.wav';
    analyze();
  } catch (e) {
    reset();
    error(
      e.name === 'EncodingError'
        ? '이 파일을 읽지 못했습니다. WAV 또는 MP3 형식으로 열어 주세요.'
        : e.message,
    );
  }
}
function soundStats(x) {
  const levels = [];
  let clipped = 0;
  for (let i = 0; i < x.length; i += 320) {
    let ss = 0;
    for (let j = i; j < Math.min(i + 320, x.length); j++) {
      ss += x[j] ** 2;
      if (Math.abs(x[j]) > 0.995) clipped++;
    }
    levels.push(Math.sqrt(ss / 320));
  }
  const sorted = levels.slice().sort((a, b) => a - b),
    q = (p) => sorted[Math.floor(p * sorted.length)],
    peak = q(0.97);
  const threshold = Math.max(0.0012, Math.min(peak * 0.27, Math.max(peak * 0.065, q(0.1) * 2.8)));
  const spans = [];
  for (let i = 0; i < levels.length; i++) {
    if (levels[i] < threshold) continue;
    let a = spans.at(-1);
    if (!a || i - a.end > 10) spans.push({ start: i, end: i + 1, n: 1 });
    else {
      a.end = i + 1;
      a.n++;
    }
  }
  const runs = spans.filter((a) => a.n >= 4);
  if (!runs.length || peak < 0.002 || runs.reduce((s, r) => s + r.n, 0) < 10)
    throw Error('목소리가 충분히 들리지 않습니다. 마이크를 가까이 두고 다시 녹음해 보세요.');
  let start = runs[0].start * 0.02,
    end = runs.at(-1).end * 0.02,
    pauses = [];
  runs.slice(1).forEach((r, i) => {
    let len = (r.start - runs[i].end) * 0.02;
    if (len >= 1.5) pauses.push({ at: runs[i].end * 0.02, len });
  });
  return {
    start,
    end,
    pauses,
    duration: end - start,
    quiet: peak < 0.014,
    clipped: clipped / x.length > 0.003,
    noisy: q(0.1) > 0.45 * peak,
  };
}
function kill() {
  engine?.terminate();
  engine = null;
  loaded = false;
  pending?.reject(Error('취소'));
  pending = null;
}
async function recognize(samples, id) {
  await Promise.all([loadScript('speech'), loadScript('dictionary')]);
  if (job !== id) return [];
  return new Promise((resolve, reject) => {
    pending = { resolve, reject };
    function run() {
      $('progressText').textContent = '영어를 인식하고 있어요…';
      engine.postMessage({ samples }, [samples.buffer]);
    }
    if (loaded) {
      run();
      return;
    }
    const workerURL = URL.createObjectURL(
      new Blob([window.speechWorker], { type: 'text/javascript' }),
    );
    engine = new Worker(workerURL);
    URL.revokeObjectURL(workerURL);
    engine.onmessage = ({ data: d }) => {
      if (d.ready) {
        loaded = true;
        run();
      } else if (d.error) {
        console.error(d.error);
        pending?.reject(Error('음성 인식 중 오류가 났습니다. 다른 탭을 닫고 다시 분석해 주세요.'));
        kill();
      } else if (d.words) {
        pending?.resolve(d.words);
        pending = null;
      } else if (d.progress) {
        $('progress').value = d.progress;
        $('progressText').textContent = '영어 인식 중 · ' + Math.round(d.progress * 100) + '%';
      }
    };
    engine.onerror = (e) => {
      console.error(e.message);
      pending?.reject(
        Error('인식기를 실행하지 못했습니다. 최신 Chrome 또는 Edge에서 열어 주세요.'),
      );
      kill();
    };
    window.initModel(engine);
  });
}
$('abort').onclick = () => {
  job++;
  kill();
  state('ready');
  error('분석을 중지했습니다. 녹음은 다시 분석할 수 있어요.');
};
$('reanalyze').onclick = analyze;
async function analyze() {
  const id = ++job;
  analysis = null;
  state('wait');
  error('');
  $('progressText').textContent = loaded
    ? '영어를 인식하고 있어요…'
    : 'PC에서 음성 인식기를 준비하고 있어요…';
  $('progress').removeAttribute('value');
  try {
    const stats = soundStats(clip.x),
      offset = Math.max(0, stats.start - 0.24);
    const words = await recognize(
      clip.x.slice(Math.round(offset * 16000), Math.round((stats.end + 0.24) * 16000)),
      id,
    );
    if (id !== job) return;
    words.forEach((w) => {
      w.start += offset;
      w.end += offset;
    });
    if (!words.length)
      throw Error('인식된 영어가 없습니다. 소음이 적은 곳에서 다시 녹음해 주세요.');
    analysis = { ...stats, words };
    renderResult();
  } catch (e) {
    if (id !== job) return;
    analysis = null;
    error(e.message);
  }
  if (id === job) {
    state('ready');
    if (task) renderProgress();
  }
}
const sounds = {
  AA: 'ɑ',
  AE: 'æ',
  AH: 'ʌ',
  AO: 'ɔ',
  AW: 'aʊ',
  AY: 'aɪ',
  B: 'b',
  CH: 'tʃ',
  D: 'd',
  DH: 'ð',
  EH: 'ɛ',
  ER: 'ɝ',
  EY: 'eɪ',
  F: 'f',
  G: 'ɡ',
  HH: 'h',
  IH: 'ɪ',
  IY: 'i',
  JH: 'dʒ',
  K: 'k',
  L: 'l',
  M: 'm',
  N: 'n',
  NG: 'ŋ',
  OW: 'oʊ',
  OY: 'ɔɪ',
  P: 'p',
  R: 'ɹ',
  S: 's',
  SH: 'ʃ',
  T: 't',
  TH: 'θ',
  UH: 'ʊ',
  UW: 'u',
  V: 'v',
  W: 'w',
  Y: 'j',
  Z: 'z',
  ZH: 'ʒ',
};
const drills = {
  R: '혀끝을 입천장에 붙이지 말고 살짝 뒤로 당겨 보세요.',
  L: '혀끝을 윗니 바로 뒤에 가볍게 대고 공기를 양옆으로 보내 보세요.',
  F: '윗니를 아랫입술에 가볍게 대고 바람을 내보내세요.',
  V: '윗니를 아랫입술에 대고 목이 울리게 소리를 내세요.',
  TH: '혀끝을 치아 사이에 살짝 내밀고 바람을 내보내세요.',
  DH: '혀끝을 치아 사이에 살짝 대고 목을 울리며 소리 내세요.',
  Z: '이를 가까이 두고 목을 울려 보세요. 끝에 ‘으’를 붙이지 않도록 들어 보세요.',
  SH: '입술을 약간 둥글게 모으고 바람이 이어지게 하세요.',
  NG: '혀 뒤를 올려 코로 울리세요. 뒤에 별도의 모음을 붙이지 마세요.',
  AE: '입을 옆으로 살짝 벌리면서 턱을 내려 보세요.',
  IH: '입에 힘을 빼고 짧고 가볍게 소리 내 보세요.',
  IY: '입꼬리를 조금 당기고 혀 앞부분을 높여 보세요.',
  OW: '한 소리 안에서 입술이 둥글게 모이는지 들어 보세요.',
  ER: '혀끝이 입천장에 닿지 않게 하고 모음에서 바로 혀를 뒤로 당기세요.',
  W: '처음에 입술을 둥글게 모았다가 다음 모음으로 부드럽게 이어 보세요.',
};
function lookup(w) {
  return Object.hasOwn(window.dict, w) ? window.dict[w] : null;
}
function guide(w) {
  const entry = lookup(w);
  if (!entry) return '<p class="sub">사전에 없는 표기입니다. 앞뒤 문맥과 함께 들어 보세요.</p>';
  const parts = entry.split(' '),
    vowels = parts.filter((p) => /\d/.test(p)),
    accent = vowels.findIndex((p) => p.endsWith('1'));
  const ipa = parts
    .map((p) => (p === 'AH0' ? 'ə' : p === 'ER0' ? 'ɚ' : sounds[p.replace(/\d/, '')] || ''))
    .join('');
  const key = parts.map((p) => p.replace(/\d/, '')).find((p) => drills[p]);
  return (
    '<p class="ipa">/' +
    ipa +
    '/</p><p class="sub">미국식 대표 발음' +
    (vowels.length > 1 && accent >= 0
      ? ' · ' + vowels.length + '음절 중 ' + (accent + 1) + '번째에 강세'
      : '') +
    '</p>' +
    (key
      ? '<p><strong>/' + sounds[key] + '/</strong> ' + drills[key] + '</p>'
      : '<p>예시를 듣고 모음의 길이와 끝소리를 비교해 보세요.</p>')
  );
}
function align(ref, words) {
  const a = ref,
    b = words.map((w) => w.text),
    m = a.length,
    n = b.length;
  const cost = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));
  const same = (x, y) =>
    x === y ||
    x.replaceAll("'", '') === y.replaceAll("'", '') ||
    (!!lookup(x) && lookup(x) === lookup(y));
  for (let j = 0; j <= n; j++) cost[0][j] = j;
  for (let i = 1; i <= m; i++) {
    cost[i][0] = i;
    for (let j = 1; j <= n; j++)
      cost[i][j] = Math.min(
        cost[i - 1][j - 1] + (same(a[i - 1], b[j - 1]) ? 0 : 1),
        cost[i][j - 1] + 1,
        cost[i - 1][j] + 1,
      );
  }
  let i = m,
    j = n,
    out = [];
  while (i || j) {
    if (i && j && same(a[i - 1], b[j - 1])) out.push({ type: 'match', ref: a[--i], k: --j });
    else if (i && j && cost[i][j] === cost[i - 1][j - 1] + 1)
      out.push({ type: 'sub', ref: a[--i], k: --j });
    else if (i && cost[i][j] === cost[i - 1][j] + 1) out.push({ type: 'miss', ref: a[--i], k: j });
    else out.push({ type: 'add', ref: b[--j], k: j });
  }
  return out.reverse();
}
function metric(label, value, unit, hint) {
  return (
    '<div><small>' +
    label +
    '</small><span class="stat">' +
    value +
    '<em>' +
    unit +
    '</em></span><small>' +
    hint +
    '</small></div>'
  );
}
function detail(i, play = true) {
  const { items, words } = analysis,
    item = items[i],
    k = item.k,
    w = words[k],
    missing = item.type === 'miss',
    target = item.ref;
  document
    .querySelectorAll('.words button')
    .forEach((el, q) => el.classList.toggle('selected', q === i));
  const start = missing ? (words[k - 1]?.end ?? 0) - 0.65 : w.start - 0.18;
  const end = missing ? (w?.start ?? clip.duration) + 0.65 : w.end + 0.18;
  const text = {
    miss: '인식된 단어가 없어요. 앞뒤 구간을 들어 보세요.',
    sub: '다르게 인식됨 · ' + (w?.text || ''),
    add: '원문에 없는 인식 결과',
    match:
      mode === 2 ? '인식된 단어' : target === w?.text ? '원문과 일치' : '비슷한 발음 · ' + w?.text,
  }[item.type];
  $('detail').innerHTML =
    '<b lang="en">' +
    target +
    '</b>　<small>' +
    text +
    '</small>' +
    guide(target) +
    '<div class="actions"><button id="myWord" class="tint">' +
    icon('play') +
    (missing ? '앞뒤 구간' : '녹음 구간') +
    ' · ' +
    fmt(Math.max(0, start)) +
    '</button><button id="targetWord">' +
    icon('volume') +
    '예시 발음</button><button id="phrase">문맥 듣기</button></div>';
  $('myWord').onclick = () => playPart(start, end, 0.85);
  $('targetWord').onclick = () => speak(target);
  $('phrase').onclick = () =>
    playPart(
      (words[Math.max(0, k - 2)]?.start || 0) - 0.18,
      (words[k + 2]?.end || clip.duration) + 0.18,
    );
  $('detail').insertAdjacentHTML('beforeend', '<div id="contour"></div>');
  player.ontimeupdate = null;
  contour((start + end) / 2, start, end);
  if (play) $('myWord').click();
}
function renderResult() {
  const a = analysis,
    { words, duration, pauses } = a,
    ref = tokens(promptText()),
    n = words.length,
    read = mode === 1;
  const items = (a.items = read
    ? align(ref, words)
    : words.map((w, k) => ({ type: 'match', k, ref: w.text })));
  const mis = items.filter((i) => i.type === 'sub' || i.type === 'miss'),
    extra = items.filter((i) => i.type === 'add'),
    hits = ref.length - mis.length;
  const rate = (a.rate = duration >= 5 && n >= 5 ? Math.round((n * 60) / duration) : null);
  const examples = mis
    .slice(0, 3)
    .map((i) => i.ref)
    .join(', ');
  const ratio = (a.ratio = read ? Math.round((hits * 100) / ref.length) : null);
  const text = words.map((w) => w.text).join(' ');
  const repeated = words.filter((w, i) => i && w.text === words[i - 1].text);
  const fillers = words.filter((w) => /^(uh+|um+|erm+|hmm+)$/.test(w.text));
  let notes = [];
  if (a.clipped || a.quiet || a.noisy)
    notes.push(
      a.clipped
        ? '큰 소리가 찌그러졌을 수 있어요. 마이크를 조금 멀리 두세요.'
        : a.quiet
          ? '녹음 소리가 작아요. 마이크에 조금 더 가까이 말해 보세요.'
          : '배경음이 계속 들리는지 확인해 보세요. 쉼 감지가 부정확할 수 있어요.',
    );
  if (read) {
    if (mis.length > 0)
      notes.push(
        ratio < 40
          ? '원문과 다르게 인식한 부분이 많아요. 녹음과 원문이 같은지 먼저 확인해 보세요.'
          : '<b>' +
              examples +
              '</b>부터 들어 보세요. 먼저 예시를 따라 한 단어로 읽고, 앞뒤 단어와 이어 읽어 보세요.',
      );
    else
      notes.push(
        '모든 원문 단어가 인식됐어요. 이번에는 강조하고 싶은 낱말을 하나씩 정해 강약을 살려 보세요.',
      );
    if (extra.length)
      notes.push(
        '원문 외에 ' +
          extra.length +
          '단어가 더 인식됐어요. 보라색 표시를 눌러 반복해서 읽은 곳인지 들어 보세요.',
      );
  } else {
    if (repeated.length || fillers.length)
      notes.push(
        '연속으로 반복된 단어 ' +
          repeated.length +
          '회, um·uh 같은 소리 ' +
          fillers.length +
          '회가 인식됐어요. 해당 부분이 망설임인지 자연스러운 강조인지 다시 들어 보세요.',
      );
    if (duration < 15)
      notes.push('짧게 답했어요. 언제, 어디서, 누구와 있었는지 한 장면을 더 말해 보세요.');
    else if (idx === 7 || idx === 8 || idx === 9)
      notes.push(
        '상대방이 대답할 여지가 있도록 요청과 질문 사이에 잠깐 쉬어 보세요. 마지막에는 확인이나 감사 인사를 덧붙여 보세요.',
      );
    else if (!/\b(because|so|since|for example|for instance|that is why)\b/.test(text))
      notes.push(
        '이유나 예시를 덧붙일 수 있는 곳을 찾아 “because”나 “for example”로 한 문장 더 이어 보세요.',
      );
    else
      notes.push(
        '답변의 첫 문장과 마지막 문장을 들어 보세요. 질문에 대한 답과 구체적인 사례가 서로 이어지는지 확인하세요.',
      );
  }
  if (task) {
    notes.length = 0;
    notes.push(task.ih);
  }
  if (pauses.length)
    notes.push(
      '가장 긴 쉼은 ' +
        Math.max(...pauses.map((p) => p.len)).toFixed(1) +
        '초예요. 문장 중간에 멈췄다면 그 구절만 한 호흡으로 다시 말해 보세요.',
    );
  else if (duration > 20)
    notes.push(
      '1.5초 이상 멈춘 구간이 없어요. 문장이 바뀌는 곳에서 짧게 쉬면 듣는 사람이 내용을 따라가기 쉬워요.',
    );
  if (rate !== null && rate > 180)
    notes.push(
      '인식된 단어 수에 비해 속도가 빨라요. 끝소리가 잘 들리는지 확인하고 한 번 더 천천히 말해 보세요.',
    );
  if (rate !== null && rate < 85 && !pauses.length)
    notes.push('단어 사이가 길게 들리는지 확인해 보세요. 자주 쓰는 두세 단어를 묶어 읽어 보세요.');
  const metrics =
    (read
      ? metric('원문 일치율', ratio, '% ', hits + ' / ' + ref.length + '단어')
      : metric('인식된 영어', n, '단어', '자동 인식 기준')) +
    metric('말하기 구간', duration.toFixed(1), '초', '처음과 끝 무음 제외') +
    metric(
      '평균 속도',
      rate ?? '–',
      rate ? 'WPM' : '',
      rate ? '분당 인식 단어 수' : '5초·5단어부터 표시',
    ) +
    metric('긴 쉼', pauses.length, '회', '중간에 1.5초 이상');
  const demo = !read
    ? ''
    : isDemo
      ? '<p class="note">체험용 합성 음성은 원문의 <b>work</b>를 <b>school</b>로 바꿔 읽고 첫 문장 뒤에 쉬었습니다. 다른 표시는 인식 오류일 수 있어요.</p>'
      : '';
  $('result').innerHTML =
    '<section class="card"><div class="row"><h2>' +
    icon('spark') +
    '연습 결과</h2><button class="tint" id="save">' +
    icon('history') +
    '기록 저장</button></div><div class="stats">' +
    metrics +
    '</div>' +
    demo +
    '<div class="advice"><strong>다음 연습에서 해 볼 일</strong><ul>' +
    notes.map((t) => '<li>' + t + '</li>').join('') +
    '</ul></div>' +
    (pauses.length
      ? '<div><b>쉼 전후 다시 듣기</b><br>' +
        pauses
          .map(
            (p, i) =>
              '<button class="tag" data-gap="' +
              i +
              '">' +
              icon('play') +
              fmt(p.at) +
              ' · ' +
              p.len.toFixed(1) +
              '초 쉼</button>',
          )
          .join('') +
        '</div>'
      : '') +
    '<p class="desc">' +
    (read
      ? '일치율은 원문에서 인식된 단어의 비율로, 동음어 일부를 포함하고 추가 단어는 별도로 표시합니다. 발음 점수가 아닙니다. '
      : '') +
    '속도는 중간 쉼을 포함합니다. 음량으로 쉼을 추정하므로 소음에 따라 달라질 수 있습니다.</p></section>' +
    '<section class="card"><h2>' +
    (read ? '원문과 비교하기' : '내 답변 다시 듣기') +
    '</h2><p class="desc">단어를 누르면 주변 소리를 함께 재생합니다. ' +
    (read
      ? '주황색은 다르게 인식했거나 빠진 단어, 보라색은 추가로 인식한 단어예요.'
      : '발음 기호와 예시 발음을 비교해 보세요.') +
    '</p>' +
    '<div class="words" lang="en">' +
    items
      .map(
        (t, i) =>
          '<button data-word="' +
          i +
          '" class="' +
          { add: 'extra', sub: 'mismatch', miss: 'mismatch', match: '' }[t.type] +
          '" title="' +
          { add: '추가 인식', sub: '다르게 인식', miss: '인식 누락', match: '다시 듣기' }[t.type] +
          '">' +
          (t.type === 'add' ? '+ ' : '') +
          t.ref +
          '</button>',
      )
      .join(' ') +
    '</div><div class="detail" id="detail"></div>' +
    (read ? '<h3>음성 인식 원문</h3><p class="desc" lang="en">' + text + '</p>' : '') +
    '<p class="desc">인식기가 낱말을 잘못 적을 수 있습니다. 사전 발음은 실제 발음과 다를 수 있으며, 강세는 사전 기준입니다.</p></section>' +
    (!read
      ? '<section class="card checks"><h2>답변 내용 스스로 점검하기</h2>' +
        [...checks(), '내용을 자연스럽게 마무리했나요?']
          .map((c) => '<label><input type="checkbox">' + c + '</label>')
          .join('') +
        '</section>'
      : '');
  document.querySelectorAll('[data-gap]').forEach(
    (btn) =>
      (btn.onclick = () => {
        const p = pauses[+btn.dataset.gap];
        playPart(p.at - 1.5, p.at + p.len + 1.5);
      }),
  );
  document
    .querySelectorAll('[data-word]')
    .forEach((btn) => (btn.onclick = () => detail(+btn.dataset.word)));
  detail(
    Math.max(
      0,
      items.findIndex((i) => i.type !== 'match'),
    ),
    false,
  );
  if (!read) {
    $('result').firstElementChild.insertAdjacentHTML(
      'beforebegin',
      '<section class="card coach" id="coach"></section>',
    );
    showCoach();
  }
  $('save').onclick = save;
  const exportBtn = document.createElement('button');
  exportBtn.innerHTML = icon('down') + '결과를 텍스트로 저장';
  exportBtn.onclick = downloadReport;
  $('save').closest('section').append(exportBtn);
}
function downloadReport() {
  const a = analysis,
    read = mode === 1;
  const report = [
    'Echo · OPIc Studio',
    new Date().toLocaleString('ko-KR') +
      ' · ' +
      topic() +
      ' · ' +
      (read ? '따라 읽기' : '자유 답변') +
      (isDemo ? ' · 체험용 합성 음성' : ''),
    '',
    read ? '[원문]' : '[질문]',
    promptText(),
    '',
    '[음성 인식 결과]',
    a.words.map((w) => w.text).join(' '),
    '',
    '[말하기 기록]',
    '말하기 구간 ' +
      a.duration.toFixed(1) +
      '초 · 인식 단어 ' +
      a.words.length +
      '개 · 평균 속도 ' +
      (a.rate === null ? '측정 보류' : a.rate + ' WPM'),
    '1.5초 이상 쉼 ' + a.pauses.length + '회',
    ...a.pauses.map((p) => '  ' + fmt(p.at) + '부터 ' + p.len.toFixed(1) + '초'),
  ];
  if (read) {
    report.push('원문 일치율 ' + a.ratio + '%', '', '[원문 → 인식 결과]');
    const changes = a.items.filter((t) => t.type !== 'match');
    if (!changes.length) report.push('차이 없음');
    for (const t of changes) {
      const w = a.words[t.k];
      report.push(
        fmt(w?.start ?? a.end) +
          '  ' +
          (t.type === 'add' ? '(추가)' : t.ref) +
          ' → ' +
          (t.type === 'miss' ? '(인식되지 않음)' : w.text),
      );
    }
  }
  if (a.coach) {
    const c = a.coach;
    if (a.correction) report.push('', '[수정한 인식문]', a.correction);
    if (c.hints?.length) report.push('동음어·분리 표기 후보 · ' + c.hints.join(' / '));
    report.push(
      '',
      '[한 답변의 연습용 예상 범위] ' + c.band + (isDemo ? ' · 합성 음성 예시' : ''),
      c.why,
      ...[...c.evidence, ...c.links, ...c.times].map(
        (x) => x.label + ' · ' + (x.match || '미확인'),
      ),
      'IH 목표 · ' + c.ih,
      'AL 목표 · ' + c.al,
      '표현 예시 · ' + c.example,
      '공식 성적과 대조해 검증하지 않은 규칙 기반 추정입니다. 문법 정확도와 전체 답변의 적절성은 직접 확인하세요.',
    );
  }
  report.push(
    '',
    '[다음 연습]',
    ...Array.from(document.querySelectorAll('.advice li'), (li) => '• ' + li.textContent),
  );
  if (a.coach) report.push('', '[참고 사례]', sourceURL(sourceIndex(a.coach)));
  if (!read)
    report.push(
      '',
      '[스스로 점검]',
      ...Array.from(
        document.querySelectorAll('.checks label'),
        (el) => (el.firstChild.checked ? '[✓] ' : '[ ] ') + el.textContent,
      ),
    );
  report.push(
    '',
    '인식 오류가 있을 수 있습니다. 원문 일치율은 발음 점수나 오픽 공식 등급이 아닙니다.',
  );
  const link = document.createElement('a');
  link.href = URL.createObjectURL(
    new Blob(['\uFEFF', report.join('\r\n')], { type: 'text/plain;charset=utf-8' }),
  );
  link.download = 'Echo-' + Date.now() + '.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
const historyKey = 'echo.studio.1';
function records() {
  try {
    let r = JSON.parse(localStorage.getItem(historyKey) || '[]');
    return Array.isArray(r) ? r : [];
  } catch {
    return [];
  }
}
function save() {
  const a = analysis;
  const r = {
    date: new Date().toLocaleString('ko-KR'),
    label:
      (isDemo ? '체험 · ' : '') +
      topic() +
      ' · ' +
      (task ? session.name + ' · ' + a.coach.band : mode === 1 ? '따라 읽기' : '자유 답변'),
    rate: a.rate,
    duration: a.duration.toFixed(1),
    pauses: a.pauses.length,
    count: a.words.length,
    ratio: a.ratio,
  };
  if (a.coach && !isDemo && !task) r.coach = a.coach.summary;
  a.recordId ??= Date.now();
  r.id = a.recordId;
  try {
    localStorage.setItem(
      historyKey,
      JSON.stringify([r, ...records().filter((o) => o.id !== r.id)].slice(0, 100)),
    );
    $('save').textContent = '기록 저장됨';
    $('save').disabled = true;
  } catch {
    error('이 브라우저에서 로컬 저장을 사용할 수 없습니다.');
  }
}
function historyList() {
  const list = records();
  const review = EchoCoach.review(list.map((r) => r?.coach));
  dialog(
    '연습 기록',
    '<p>이 브라우저에 최근 100건의 요약만 저장합니다. 녹음이나 대본은 저장하지 않습니다.</p>' +
      (review ? '<div class="advice">' + escapeHTML(review) + '</div>' : '') +
      (list.length
        ? list
            .map(
              (r, i) =>
                '<div class="historyRow"><small>' +
                escapeHTML(r.date) +
                '</small><div class="row"><b>' +
                escapeHTML(r.label) +
                '</b><button data-remove="' +
                i +
                '">삭제</button></div><p>' +
                escapeHTML(
                  (r.ratio === null ? r.count + '단어' : '일치율 ' + r.ratio + '%') +
                    ' · ' +
                    r.duration +
                    '초 · ' +
                    (r.rate ?? '–') +
                    ' WPM · 긴 쉼 ' +
                    r.pauses +
                    '회' +
                    (r.coach ? ' · 예상 ' + r.coach.band : ''),
                ) +
                '</p></div>',
            )
            .join('')
        : '<h3>아직 저장한 연습이 없어요.</h3><p>분석 후 기록 저장을 눌러 보세요.</p>'),
  );
  document.querySelectorAll('[data-remove]').forEach(
    (btn) =>
      (btn.onclick = () => {
        const removed = list.splice(+btn.dataset.remove, 1)[0];
        if (analysis?.recordId === removed.id && removed.id) {
          $('save').disabled = false;
          $('save').textContent = '기록 저장';
        }
        localStorage.setItem(historyKey, JSON.stringify(list));
        historyList();
      }),
  );
}
$('history').onclick = historyList;
renderPrompt();
wave();
state('idle');

// Estimate fundamental frequency from normalized autocorrelation in short voiced frames.
function pitchAt(samples, pos) {
  if (pos < 320 || pos + 320 >= samples.length) return null;
  const frame = new Float32Array(320);
  let sum = 0;
  for (let i = 0; i < 320; i++) {
    const j = pos - 320 + i * 2;
    sum += frame[i] = (samples[j] + samples[j + 1]) * 0.5;
  }
  let power = 0;
  for (let i = 0; i < 320; i++) {
    frame[i] -= sum / 320;
    power += frame[i] ** 2;
  }
  if (power / 320 < 0.000008) return null;
  const corr = new Float32Array(126);
  let best = 0;
  for (let lag = 17; lag <= 125; lag++) {
    let cross = 0,
      sq = 0;
    for (let i = lag; i < 320; i++) {
      let a = frame[i],
        b = frame[i - lag];
      cross += a * b;
      sq += a * a + b * b;
    }
    corr[lag] = (2 * cross) / (sq + 1e-10);
    best = Math.max(best, corr[lag]);
  }
  if (best < 0.65) return null;
  for (let l = 18; l < 125; l++) {
    if (corr[l] > 0.93 * best && corr[l] > corr[l - 1] && corr[l] >= corr[l + 1]) {
      const shift = (0.5 * (corr[l - 1] - corr[l + 1])) / (corr[l - 1] + corr[l + 1] - 2 * corr[l]);
      return 8000 / (l + shift);
    }
  }
  return null;
}
function contour(center, lo, hi) {
  const from = Math.max(0, Math.min(center - 2.5, clip.duration - 5)),
    to = Math.min(clip.duration, from + 5);
  const points = [];
  for (let t = from; t < to; t += 0.02) {
    const hz = pitchAt(clip.x, Math.round(t * 16000));
    if (hz) points.push([t, 12 * Math.log2(hz / 100)]);
  }
  if (points.length < 10) return;
  const pitches = points.map((p) => p[1]).sort((a, b) => a - b),
    median = pitches[Math.floor(pitches.length / 2)];
  const x = (t) => ((t - from) / (to - from)) * 1000,
    y = (p) => Math.max(9, Math.min(91, 50 - (p - median) * 4));
  let marks = '';
  points.forEach(([time, p], i) => {
    const last = points[i - 1];
    if (last && time - last[0] < 0.05 && Math.abs(last[1] - p) < 4)
      marks += '<path d="M' + x(last[0]) + ' ' + y(last[1]) + ' L' + x(time) + ' ' + y(p) + '"/>';
    else marks += '<circle cx="' + x(time) + '" cy="' + y(p) + '" r="1.4"/>';
  });
  const position = (t) => Math.max(0, Math.min(1000, x(t)));
  $('contour').innerHTML =
    '<div class="row"><b>목소리 높낮이</b><button id="hearPitch">' +
    icon('play') +
    '이 구간 듣기</button></div><div class="pitch"><svg viewBox="0 0 1000 100" preserveAspectRatio="none" role="img" aria-label="선택한 단어 주변의 음높이 변화"><rect x="' +
    position(lo) +
    '" y="0" width="' +
    (position(hi) - position(lo)) +
    '" height="100" fill="#def2e5"/><path d="M0 50H1000" stroke="#c1d3cb" stroke-width="1" stroke-dasharray="5 6"/><g fill="#137461" stroke="#137461" stroke-width="3">' +
    marks +
    '</g></svg><span id="marker" hidden></span></div><div class="row"><small>' +
    fmt(from) +
    '</small><small>' +
    fmt(to) +
    '</small></div><p class="desc">초록 배경은 선택한 단어 주변입니다. 선이 오를수록 목소리가 높아집니다. 쉼이나 무성음처럼 음높이를 추정하기 어려운 곳은 비워 둡니다.</p>';
  $('hearPitch').onclick = () => playPart(from, to);
  const marker = $('marker');
  player.ontimeupdate = () => {
    const t = player.currentTime;
    marker.hidden = t < from || t > to;
    marker.style.left = position(t) / 10 + '%';
  };
}

function showCoach() {
  const a = analysis;
  const c = (a.coach = task
    ? Studio2.classify(task, a, a.correction, lookup)
    : EchoCoach.evaluate(a, idx, promptText(), a.correction, lookup));
  const cue = (x) => {
    const inside = escapeHTML(x.label) + '<b>' + escapeHTML(x.match || '미확인') + '</b>';
    const phraseWords = tokens(x.match);
    const i = phraseWords.length
      ? a.words.findIndex((_, start) => phraseWords.every((w, j) => a.words[start + j]?.text === w))
      : -1;
    if (i === -1)
      return '<span class="cue ' + (x.match ? '' : 'absent') + '">' + inside + '</span>';
    return (
      '<button class="cue" data-start="' +
      i +
      '" data-length="' +
      phraseWords.length +
      '" title="' +
      fmt(a.words[i].start) +
      ' 주변 듣기">' +
      inside +
      icon('play') +
      '</button>'
    );
  };
  const phrase = (t) =>
    t.length ? t.map(cue).join('') : '<small>뚜렷한 단서를 찾지 못했습니다.</small>';
  $('coach').innerHTML =
    '<div class="row"><h2>' +
    icon('spark') +
    (task ? '문항별 피드백' : (isDemo ? '합성 음성 체험 · ' : '') + '자유 답변 분석') +
    '</h2><button class="tint" id="correct">' +
    icon('pen') +
    '인식문 확인·수정</button></div>' +
    '<div class="estimate"><div><small>예상 등급 범위 · 연습용</small><strong>' +
    c.band +
    '</strong></div><div><p>' +
    escapeHTML(c.why) +
    '</p><small>한 답변의 ' +
    (a.correction ? '수정한 인식문' : '자동 인식문') +
    '과 녹음에서 찾은 단서입니다. 실제 시험 성적과 대조해 검증하지 않았습니다.</small></div></div>' +
    '<div class="signals"><b>질문에 대한 답</b><div>' +
    phrase(c.evidence) +
    '</div><b>문장 연결</b><div>' +
    phrase(c.links) +
    '</div><b>시간 표현</b><div>' +
    phrase(c.times) +
    '</div></div>' +
    (c.longest
      ? '<button id="listenGap" class="tag">' +
        icon('play') +
        fmt(c.longest.at) +
        ' · ' +
        c.longest.len.toFixed(1) +
        '초 쉰 부분 듣기</button>'
      : '') +
    '<div class="goals"><div><h3>IH 목표</h3><p>' +
    escapeHTML(c.ih) +
    '</p></div><div><h3>AL 목표</h3><p>' +
    escapeHTML(c.al) +
    '</p><p lang="en">' +
    escapeHTML(c.example) +
    '</p></div></div>' +
    '<details><summary>추정 방법과 한계</summary><p>표현의 출현, 단어 수와 반복, 긴 쉼을 규칙으로 조합합니다. 녹음이 12초 미만이거나 24단어 미만이면 보류합니다. 이는 앱 내부 기준입니다. 연결어만으로 논리나 문단 구성을 확인할 수 없고, 시간 표현이 있어도 시제가 정확하다는 뜻은 아닙니다.</p>' +
    '<p>IH와 AL을 구별하려면 여러 주제에서 이야기를 이어 가고 돌발 상황에 대응하는 능력도 확인해야 합니다. 공식 평가에는 과제 수행, 정확성, 내용과 맥락, 담화 구성이 함께 반영됩니다. 아래에서 녹음을 다시 듣고 질문에 실제로 답했는지 확인하세요.</p>' +
    '<a href="https://www.actfl.org/assessments/postsecondary-assessments/oral-proficiency-interview-computer-opic" target="_blank" rel="noopener noreferrer">ACTFL 공식 평가 안내 ↗</a></details>';
  connectCoach(c);
  $('coach')
    .querySelectorAll('[data-start]')
    .forEach(
      (btn) =>
        (btn.onclick = () => {
          const start = +btn.dataset.start,
            end = start + Number(btn.dataset.length) - 1;
          playPart(a.words[start].start - 1.2, a.words[end].end + 1.3, 0.9);
        }),
    );
  if (c.longest)
    $('listenGap').onclick = () => playPart(c.longest.at - 2, c.longest.at + c.longest.len + 2);
  $('correct').onclick = () => {
    const raw = a.words.map((w) => w.text).join(' ');
    dialog(
      '인식문 확인·수정',
      '<p>실제 녹음과 다르게 적힌 단어만 고쳐 주세요. 수정한 내용은 예상 범위와 목표별 피드백에 적용됩니다. 아래 재생 구간, 말하기 수치와 음성 인식 원문은 유지됩니다.</p><textarea id="corrected" aria-label="수정할 인식문" maxlength="7000" lang="en"></textarea><p id="fixError" role="alert"></p><div class="row"><button id="restoreText">원문으로 되돌리기</button><button class="primary" id="rescore">다시 평가</button></div>',
    );
    $('corrected').value = a.correction || raw;
    $('restoreText').onclick = () => {
      $('corrected').value = raw;
    };
    $('rescore').onclick = () => {
      const s = $('corrected').value.trim(),
        n = tokens(s).length;
      if (
        !n ||
        /[가-힣]/.test(s) ||
        Math.abs(n - a.words.length) > Math.max(8, a.words.length * 0.4)
      ) {
        $('fixError').textContent = '녹음 분량에 맞춰 영어 인식 오류만 수정해 주세요.';
        return;
      }
      a.correction = s === raw ? '' : s;
      $('dialog').close();
      showCoach();
      if ($('save').disabled) {
        $('save').disabled = false;
        $('save').textContent = '기록 업데이트';
      }
      $('correct').focus({ preventScroll: true });
    };
  };
}
