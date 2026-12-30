'use strict';
// An uncalibrated practice rubric. A cue is evidence to replay, never proof of proficiency.
const EchoCoach = (() => {
  const groups = [
    [
      '풍경',
      '자주 하는 활동',
      'park|garden|trail|lake|tree|bench|grass|path|river|playground|pond',
      'tree|lake|grass|bench|path|pond|green|flower|quiet|beautiful|river|playground',
      'usually|often|every|weekend|walk|run|jog|bike|ride|picnic|sit|read',
      '입구에서 보이는 풍경 한 가지와 그곳에서 자주 하는 행동을 이어 보세요.',
      '계절에 따라 풍경과 산책 방법이 어떻게 바뀌는지 한 장면씩 대조해 보세요.',
      'In winter the pond freezes, so I take the path along the fence.',
    ],
    [
      '집의 특징',
      '선호 이유',
      'apartment|home|house|flat|room|kitchen|bedroom|balcony|studio',
      'floor|window|near|small|large|bright|view|space|quiet|sun|light|cozy|live|building',
      'because|why|reason|lets|makes|helps|so|where',
      '집을 한 문장으로 소개하고, 방 하나를 골라 그곳을 좋아하는 이유를 말해 보세요.',
      '방의 특징이 일상을 어떻게 바꾸는지 구체적인 행동으로 보여 주세요.',
      'The room faces east, so I can read by the window before work.',
    ],
    [
      '계획이 바뀐 계기',
      '당시 감정',
      'trip|travel|train|vacation|flight|hotel|airport|museum|beach|arrived|journey|holiday|city|travelled|traveled|plan|drove|plane',
      "but|instead|suddenly|until|unexpected|rain|missed|couldn't|could not|cancel|closed|broke|delay|unfortunately",
      'felt|feel|upset|happy|sad|glad|disappointed|surprised|excited|worried|anxious|frustrated|relieved|angry|nervous',
      '원래 계획, 뜻밖의 사건, 그때 든 감정을 시간 순서대로 말해 보세요.',
      '대안을 택한 이유와 그 결과를 연결하세요. 같은 일이 생기면 어떻게 할지도 덧붙여 보세요.',
      'If it happens again, I’ll check the forecast before we leave.',
    ],
    [
      '이전 취향',
      '현재 취향',
      'music|song|rock|band|jazz|pop|listen|hip hop|rap|singer|album|classical',
      'used to|back then|before|younger|school|kid|child|years ago',
      'now|these days|today|recently|lately|prefer',
      '예전에 듣던 음악과 요즘 음악을 각각 한 곡씩 예로 들어 보세요.',
      '취향이 바뀐 계기를 하나의 사건으로 들려주고 지금의 선택과 연결하세요.',
      'After I moved, I started listening to jazz on the train.',
    ],
    [
      '카페의 매력',
      '최근 사건',
      'coffee|cafe|latte|barista|bakery|espresso|tea|cappuccino',
      'because|favorite|favourite|love|special|like|quiet|friendly|cozy|owner',
      'yesterday|last|ago|recently|one day|met|ordered|visited|went|saw',
      '단골 카페의 특별한 점을 말한 뒤 최근 방문에서 있었던 일을 설명하세요.',
      '최근에 주고받은 말이나 행동을 묘사하고, 다시 가는 이유로 연결해 보세요.',
      'The owner saved my usual seat, which made me feel at home.',
    ],
    [
      '주말 일과',
      '날씨에 따른 변화',
      'weekend|saturday|sunday|weather|rain|sunny|outdoors|indoors',
      'usually|often|every|morning|afternoon|evening|first|normally',
      'rain|weather|cold|hot|snow|storm|sunny|indoors|outside',
      '보통 주말의 아침과 오후를 말한 뒤 비가 올 때의 일과를 비교하세요.',
      '날씨 때문에 계획을 바꿨던 실제 하루를 예로 들어 선택의 이유와 결과를 설명하세요.',
      'When the trail flooded, we moved our picnic indoors.',
    ],
    [
      '기억에 남는 장면',
      '그 이유',
      'movie|film|theater|theatre|cinema|scene|comedy|actor|watched',
      'scene|moment|part|character|ending|when|happened',
      'because|reminded|reason|felt|made me|so|laughed',
      '줄거리 전체보다 기억에 남은 장면 하나를 골라 왜 인상 깊었는지 설명하세요.',
      '등장인물이 한 행동과 그 순간 내 감정이 달라진 이유를 연결하세요.',
      'I laughed at first, but then I realized he was serious.',
    ],
    [
      '변경 사유',
      '다른 선택지',
      'reservation|table|dinner|booking|booked|restaurant|reschedule',
      "because|cannot|can't|unable|work|emergency|something|meeting|sick|came up",
      "or|another option|otherwise|if not|alternatively|other option|doesn't work|does not work",
      '기존 예약 정보와 변경 이유를 짚고, 가능한 날짜나 시간 두 가지를 제안하세요.',
      '첫 제안이 거절됐다고 가정하세요. 두 번째 제안과 마지막 확인 질문까지 이어 보세요.',
      'If Friday is fully booked, could we come in at noon on Sunday?',
    ],
    [
      '투숙 조건',
      '서로 다른 문의',
      'hotel|room|stay|book|night|check in|breakfast|reservation',
      'weekend|night|friday|saturday|sunday|month|week|single|double|guest|two|date|stay',
      '',
      '숙박 일정과 인원을 밝히고 요금, 조식, 체크인처럼 서로 다른 항목을 물어보세요.',
      '희망 객실이 없다면 조건을 조정해 대안을 묻고, 총비용을 다시 확인하세요.',
      'If there are no doubles left, how much would two singles cost?',
    ],
    [
      '물건의 특징',
      '회수 방법',
      'bus|lost|left|forgot|missing|backpack|wallet|bag|phone|glasses|umbrella',
      'red|black|blue|green|brown|white|yellow|silver|small|big|leather|case|pocket|stripe|label|large|color|grey|gray',
      'pick up|collect|find|get it back|contact|call|let me know|where|reach|send|return',
      '버스를 탄 시간과 물건의 특징을 두 가지 말하고, 돌려받을 방법을 물어보세요.',
      '오늘 찾으러 갈 수 없다고 가정하고 대리 수령이나 배송이 가능한지 확인하세요.',
      'Could someone else pick it up if I send a copy of my receipt?',
    ],
  ];
  const general = [
    '구체적 상황',
    '이유 또는 결과',
    '',
    'when|where|last|yesterday|at|near|every|example|once|one day',
    'because|so|therefore|as a result|reason|which is why|since',
    '핵심 답을 먼저 말하고, 시간과 장소가 드러나는 예시로 이유를 풀어 보세요.',
    '예상과 달랐던 점, 대응한 방법, 이후의 변화를 한 흐름으로 연결하세요.',
    'I had planned to leave early, but the train was delayed, so I called ahead.',
  ];
  const linkRules = [
    ['이유·결과', /\b(because|since|so|as a result|that is why|therefore|which meant)\b/],
    ['순서', /\b(first|then|after|before|later|finally|next|eventually|in the end|once)\b/],
    [
      '전환·대안',
      /\b(but|however|instead|although|even though|otherwise|or|yet|on the other hand)\b/,
    ],
    ['조건·상황', /\b(if|when|while|unless|whenever|as soon as|in case)\b/],
    ['구체화', /\b(for example|for instance|especially|such as|in fact|which|where)\b/],
  ];
  const timeRules = [
    [
      '과거',
      /\b(was|were|did|had|went|got|took|felt|made|found|thought|came|saw|used to|left|bought|met|chose|gave|said|lost|flew|ate|drove|spent|told|ran|began|[a-z]{3,}ed)\b/,
    ],
    [
      '현재',
      /\b(am|is|are|i'm|it's|there's|usually|often|now|these days|every|i (live|like|work|go|love|prefer|need|want|remember))\b/,
    ],
    [
      '미래',
      /\b(will|i'll|we'll|going to|plan to|planning to|next time|tomorrow|in the future|next (year|week|month))\b/,
    ],
  ];
  const pattern = (s) => new RegExp('\\b(?:' + s + ')(?:s|es|ed|ing)?\\b');
  function evaluate(
    { words, duration, pauses = [], noisy, quiet, clipped },
    idx,
    prompt,
    correction,
    known,
  ) {
    const raw = words.map((w) => w.text).join(' ');
    const parse = (s) =>
      s
        .toLowerCase()
        .replace(/[’‘]/g, "'")
        .match(/[a-z]+(?:'[a-z]+)*/g) || [];
    const list = parse(correction || raw),
      text = list.join(' '),
      n = list.length;
    const g = groups[idx] || general;
    const hit = (re) => re.exec(text)?.[0] || '';
    const cues = (rules) =>
      rules.map(([label, re]) => ({ label, match: hit(re) })).filter((x) => x.match);
    const times = cues(timeRules),
      links = cues(linkRules);
    const first =
      (idx === 2 &&
        hit(
          /\b(rain(?:ed|ing)?|missed|cancelled|canceled|closed|broke|delayed|storm|snow|unexpected|traffic|could not|couldn't)\b/,
        )) ||
      hit(pattern(g[3]));
    let second = hit(pattern(g[4] || '(?!)'));
    const questions = cues([
      ['요금', /\b(cost|price|rate|much|fee|charges?)\b/],
      ['식사', /\b(breakfast|dinner|lunch)\b/],
      ['시간', /\b(check in|check out|checkout|arrival)\b/],
      ['주차', /\b(park|parking)\b/],
      ['조망', /\b(view|ocean|balcony)\b/],
      ['시설', /\b(pool|gym|wifi|internet)\b/],
      ['취소', /\b(cancel|cancellation|refund)\b/],
      ['이동', /\b(airport|shuttle|transportation)\b/],
    ]);
    if (idx === 8) second = questions.length >= 3 ? questions.map((q) => q.match).join(', ') : '';
    const topic = idx === -1 ? '' : hit(pattern(g[2]));
    const request = hit(
      /\b(could|would|can|may|how|what|where|when|do you|is there|are there|please|wondering|like to know)\b/,
    );
    const role = idx >= 7,
      past = times.some((t) => t.label === '과거');
    const task = !!(first && second && (!role || request) && (![2, 3, 4, 6].includes(idx) || past));
    const seq = list.slice(3).map((_, i) => list.slice(i, i + 4).join(' '));
    const loop = new Set(seq).size < seq.length * 0.68;
    const echo = parse(prompt).join(' ');
    const verbatim =
      echo.length > 25 &&
      (text === echo || (text.startsWith(echo) && n < parse(prompt).length + 14));
    const noise =
      words.filter((w) => !known(w.text) && !/^(uh+|um+|er+|hmm+)$/.test(w.text)).length /
      words.length;
    const failures = [];
    if (words.length < 24 || duration < 12 || n < 24)
      failures.push('분석할 말이 짧아요. 한 가지 사건과 결과까지 녹음해 보세요.');
    if (loop || new Set(list).size < 12 || verbatim)
      failures.push(
        '같은 구절이나 질문의 반복이 많아요. 자기 경험을 자신의 말로 다시 답해 보세요.',
      );
    if (noisy || clipped || quiet || (!correction && noise > 0.32))
      failures.push(
        '음질 또는 자동 인식에 불확실한 부분이 많아요. 녹음 상태와 인식문을 확인하세요.',
      );
    if (!topic && idx !== -1)
      failures.push(
        '질문 주제와 연결되는 표현을 찾지 못했어요. 선택한 주제와 인식문을 확인하세요.',
      );
    const event = hit(
      /\b(but|missed|suddenly|unfortunately|had to|couldn't|could not|unexpected|problem|if not|otherwise|delayed|cancelled|closed|broke|rained|came up|unable|cannot|can't)\b/,
    );
    const resolution = hit(
      /\b(so|decided|managed|found|in the end|instead|finally|another option|or|eventually|ended up)\b/,
    );
    const repair = !!(event && resolution && event !== resolution);
    const stalled = pauses.reduce((sum, p) => sum + p.len, 0) > duration * 0.22;
    const connected = links.length >= 2 && n >= 40 && new Set(list).size >= 23;
    const upper =
      task &&
      connected &&
      links.length >= 3 &&
      n >= 55 &&
      !stalled &&
      idx !== -1 &&
      (idx === 7 || idx === 2
        ? repair
        : idx === 8
          ? questions.length >= 3
          : idx === 9
            ? !!request
            : times.length >= 2);
    const band = failures.length
      ? '판단 보류'
      : upper
        ? 'IH ~ AL'
        : (connected && (first || second)) || (task && links.length)
          ? 'IM ~ IH'
          : 'IM권 또는 이하';
    const evidence = [
      { label: g[0], match: first },
      { label: g[1], match: second },
    ];
    if (role) evidence.push({ label: '질문·요청', match: request });
    const missing = evidence.filter((x) => !x.match).map((x) => x.label);
    const why = failures.length
      ? failures.join(' ')
      : [
          missing.length
            ? '‘' + missing.join('’, ‘') + '’에 해당하는 표현은 더 확인해야 해요.'
            : '질문의 두 부분과 관련된 표현이 인식됐어요.',
          connected
            ? '여러 방식으로 문장을 잇는 단서가 있어요.'
            : '이어지는 설명이 충분한지 확인하려면 구체적인 장면을 더 들어 봐야 해요.',
          stalled ? '녹음 중 긴 쉼의 비중이 컸어요.' : '',
          idx === -1
            ? '직접 입력한 질문은 주제 적합성을 자동 확인하지 못해 상위 범위 판단을 제한합니다.'
            : '',
        ]
          .filter(Boolean)
          .join(' ');
    const ih =
      (missing.length
        ? '먼저 ‘' + missing[0] + '’ 부분을 보완해 보세요. '
        : connected
          ? '이번에는 메모 없이 같은 내용을 다른 표현으로 말해 보세요. '
          : '짧은 답을 한 단락으로 늘려 보세요. ') + g[5];
    const al =
      (upper
        ? '다른 주제에서도 같은 수준으로 이야기할 수 있는지 확인하세요. '
        : !past && [2, 3, 4, 6].includes(idx)
          ? '과거 사건을 말할 때 동사 시제가 유지되는지 들어 보세요. '
          : '') + g[6];
    const longest = pauses.slice().sort((a, b) => b.len - a.len)[0];
    return {
      band,
      why,
      ih,
      al,
      example: g[7],
      evidence,
      links,
      times,
      longest,
      topic,
      idx,
      task,
      connected,
      repair,
      upper,
      summary: {
        idx,
        band,
        task,
        connected,
        upper,
        repair,
        times: times.map((t) => t.label),
        valid: !failures.length,
      },
    };
  }
  function review(saved) {
    const latest = new Map();
    for (const r of saved) {
      if (!r || !Number.isInteger(r.idx) || !groups[r.idx] || latest.has(r.idx)) continue;
      latest.set(r.idx, r);
    }
    const all = [...latest.values()].filter((r) => r.valid);
    if (!all.length) return '';
    const unseen = ['과거', '현재', '미래'].filter((t) => !all.some((r) => r.times?.includes(t)));
    const problem = all.some((r) => [2, 7].includes(r.idx) && r.task && r.repair);
    const good = all.filter((r) => r.task && r.connected).length;
    const tip =
      all.length < 3
        ? '묘사, 경험, 역할극을 섞어 세 주제 이상 녹음해 보세요.'
        : !problem
          ? '예약 변경 상황에서 사유와 대안 두 가지를 제시해 보세요.'
          : unseen.length
            ? '다음에는 ' +
              unseen.join('·') +
              '에 해당하는 내용을 자연스럽게 묻는 질문으로 연습하세요.'
            : good < all.length
              ? '질문에 포함된 두 가지 요구를 모두 다루고 이야기 순서를 정리해 보세요.'
              : '익숙하지 않은 주제에서도 말의 흐름을 이어 가는지 확인해 보세요.';
    return (
      '기본 질문별 최근 기록 중 분석 가능한 ' +
      all.length +
      '개에서 과제와 연결 표현이 함께 나타난 답변은 ' +
      good +
      '개예요. ' +
      (unseen.length
        ? '아직 확인하지 못한 시간 표현은 ' + unseen.join('·') + '입니다. '
        : '세 시간대의 표현이 모두 보였어요. ') +
      tip
    );
  }
  return { evaluate, review };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = EchoCoach;
