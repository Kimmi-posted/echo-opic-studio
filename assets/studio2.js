'use strict';
// Independent practice questions. References point to source observations, never scoring labels.
const Studio2 = (() => {
  const sources = [
    [
      'DBTqGtMqN0I',
      585,
      'IM1 → AL · 한 학습자의 회고',
      '본인 연습 녹음과 해설',
      '같은 사람이 여러 시기에 녹음한 답변을 비교합니다. 09:45에는 반복과 초점, 13:11에는 구체적인 설명과 흐름을 짚습니다. 영어 전사 오류가 많아 한국어 해설만 참고했습니다.',
    ],
    [
      '4ZbB-dSwCWI',
      743,
      'IM2 · 여행 경험과 역할극',
      '그린오픽의 수준별 시연',
      '해변에서 비를 만난 이야기는 사건과 결과가 연결됩니다. 반면 15:30에는 다른 약속을 제안하는 과제를 넘깁니다. 한 답변의 완성도와 여러 유형의 수행을 따로 봅니다.',
    ],
    [
      'LV8UZIxFDPs',
      971,
      'IH · 음악 취향의 변화',
      '채널이 IH 취득자로 소개한 화자',
      '부모님과 듣던 음악에서 새로운 곡을 접한 계기로 넘어갑니다. 과거와 현재 사이에 변화의 이유가 있는지 확인해 보세요.',
    ],
    [
      'LV8UZIxFDPs',
      1425,
      'IH · 미용실 문제 해결',
      '채널이 IH 취득자로 소개한 화자',
      '기대한 결과와 실제 결과의 차이를 밝히고 재시술과 환불을 제안합니다. 상대방의 반응을 가정해 다른 선택지로 이어 갑니다.',
    ],
    [
      'LRBVpkdCC-E',
      228,
      'AL · 과거와 현재의 집',
      'AL 답변으로 소개한 강사 시연',
      '집 구조를 비교하며 주방에서 하던 아침 일과를 덧붙입니다. 사물의 특징을 자신의 행동과 연결해 보세요.',
    ],
    [
      'LRBVpkdCC-E',
      1070,
      'AL · 지연된 항공편과 회의',
      'AL 답변으로 소개한 강사 시연',
      '화상 참석과 동료 대참을 제안하고 연결 환경, 도착 시간, 자료 전달까지 설명합니다. 제안마다 왜 가능한지 확인해 보세요.',
    ],
    [
      'SV4gnN2Q47s',
      1253,
      '모의고사 · 분실물 회수',
      '오픽스터디밍성의 15문항 시연 · 등급 미지정',
      '분실한 자리와 물건의 특징을 설명하고 마감 시간을 확인해 수령 계획을 세웁니다. 대화가 실제 다음 행동으로 이어지는지 확인하세요.',
    ],
    [
      'SV4gnN2Q47s',
      1571,
      '모의고사 · 공원 쓰레기 문제',
      '오픽스터디밍성의 15문항 시연 · 등급 미지정',
      '행사 이후의 구체적인 장면을 통해 문제를 설명한 뒤 시설 개선과 시민 참여를 제안합니다. 사례와 해결책을 연결해 보세요.',
    ],
    [
      'EOPpAJzePgo',
      956,
      'IM2와 IH · 답변 첨삭',
      '오픽노잼의 한국어 해설',
      '행동을 말한 뒤 왜 그런 선택을 했는지 연결해 보라는 코칭입니다. 영어 전사 오류가 많아 해설의 취지만 반영했습니다.',
    ],
  ];
  const rows = [
    [
      1,
      'IM2 시연',
      '카페 묘사',
      153,
      213,
      106,
      5,
      '매장 크기와 좌석을 설명한 뒤 음료 취향으로 이동',
    ],
    [
      1,
      'IM2 시연',
      '은행 비교',
      488,
      566,
      131,
      27,
      '과거와 현재를 대조하고 방문 빈도의 변화로 연결',
    ],
    [1, 'IM2 시연', '여행 경험', 743, 815, 117, 0, '해변 활동과 갑작스러운 비, 일정 변화가 이어짐'],
    [1, 'IM2 시연', '약속 변경', 930, 950, 31, 0, '어려움을 표현하고 대안 제시 없이 넘어감'],
    [2, 'IH 소개', '음악 변화', 971, 1107, 223, 7, '가족의 영향과 새 음악을 접한 계기를 설명'],
    [3, 'IH 소개', '미용실', 1425, 1560, 192, 9, '서비스 문제에 대해 재시술과 환불 등 대안을 제시'],
    [4, 'AL 강사', '주거 비교', 228, 305, 230, 4, '구조 차이를 일상 행동과 선호 이유로 연결'],
    [5, 'AL 강사', '회의 변경', 1070, 1161, 225, 9, '대안별 시간과 지원 방안까지 제시'],
    [6, '등급 미지정', '카드 분실', 1253, 1335, 167, 4, '위치와 모양을 짚고 회수 시간까지 확인'],
    [
      7,
      '등급 미지정',
      '공원 문제',
      1571,
      1688,
      244,
      5,
      '현장 사례를 제시하고 두 주체의 행동으로 확장',
    ],
  ];
  // Each task names the evidence to check, the next drill, and a comparable example.
  const tasks = [
    [
      '자기소개',
      '준비',
      'Tell me a little about yourself and one thing you look forward to this week.',
      0,
      'my name|i am|i live|i work|student|i’m|i like|i enjoy',
      '자기 소개',
      'this week|weekend|looking forward|plan|going to|will',
      '이번 주 계획',
      '이름이나 직업 정보는 생략해도 됩니다. 좋아하는 활동과 이번 주 계획을 이어 보세요.',
      '준비 문항은 종합 범위에서 제외합니다.',
      'I’m looking forward to a day off because my friend is visiting.',
    ],
    [
      '집에서 쉬는 공간',
      '묘사',
      'Which part of your home helps you unwind? Describe what you can see there and how you use it.',
      4,
      'room|house|home|kitchen|window|chair|balcony|sofa|couch|bed|desk|garden|apartment',
      '공간·사물',
      'read|drink|listen|watch|sleep|relax|rest|play|spend|sit|cook|use|enjoy',
      '그곳에서 하는 일',
      '사물 하나를 고르고 그 앞에서 자주 하는 행동을 설명하세요.',
      '같은 장소를 아침과 저녁에 어떻게 다르게 쓰는지 묘사하세요.',
      'I pull my chair up to the window to catch the last bit of sunlight.',
    ],
    [
      '평일과 주말',
      '비교',
      'Compare your evenings at home on a typical weekday and on a weekend. What causes the difference?',
      4,
      'weekday|weeknight|after work|monday|friday|during the week|work day',
      '평일',
      'weekend|saturday|sunday|day off',
      '주말',
      '같은 시간대에 평일과 주말에 하는 일을 한 가지씩 말해 보세요.',
      '행동이 달라지는 이유와 다음 날에 미치는 영향까지 연결하세요.',
      'I stay up on Saturdays because I don’t have an early train to catch.',
    ],
    [
      '집의 변화',
      '비교',
      'Think of a place you used to live in. Compare it with your home now and tell me how the move changed your routine.',
      4,
      'used to|back then|before|old|previous|lived|child|younger|grew up',
      '이전 집',
      'now|today|these days|currently|current|new|since then',
      '현재 집',
      '교통이나 공간처럼 비교 기준을 하나 정해 전후를 말하세요.',
      '구조가 달라져 바뀐 생활 습관을 구체적으로 보여 주세요.',
      'Since I moved closer to work, I have time to cook in the morning.',
    ],
    [
      '음악과 일상',
      '묘사',
      'What music do you put on when you need energy? Explain where you listen and what it does for you.',
      2,
      'music|song|album|rock|jazz|rap|playlist|pop|band|hip hop|singer|classical',
      '음악 선택',
      'feel|help|mood|energy|relax|makes|start|focus|dance|wake|happy|cheer',
      '느낌·효과',
      '어떤 음악을 어디서 듣는지 한 장면으로 설명하세요.',
      '듣기 전과 후에 기분이나 행동이 어떻게 바뀌는지 말하세요.',
      'The beat gets me moving even on a slow morning.',
    ],
    [
      '취향이 바뀐 계기',
      '비교',
      'How did you discover the music you enjoy today? Contrast it with what you listened to years ago.',
      2,
      'used to|before|younger|school|child|years ago|back then|kid|grew up',
      '예전 취향',
      'now|today|these days|lately|currently|prefer|since then|still',
      '요즘 취향',
      '과거와 현재에 즐긴 음악을 각각 예로 드세요.',
      '취향이 달라진 순간을 설명하고 지금까지 이어진 영향을 말하세요.',
      'My roommate played a live recording, and that changed my mind about jazz.',
    ],
    [
      '기억나는 공연',
      '경험',
      'Tell me about a live or recorded performance you remember. What happened and how did you react?',
      8,
      'concert|music|show|performance|stage|band|singer|crowd|song|video|festival',
      '공연 상황',
      'felt|laughed|cried|surprised|moved|cheered|excited|happy|disappointed|loved|amazed|sang|shocked',
      '반응',
      '공연에서 기억나는 행동과 당시 반응을 말하세요.',
      '그 일이 왜 특별했는지 평소의 기대와 비교하세요.',
      'The audience kept singing after the lights went out.',
    ],
    [
      '여행지 소개',
      '묘사',
      'Recommend a place for a short trip. Describe the area and tell me what a first-time visitor could do there.',
      4,
      'town|city|beach|island|mountain|coast|village|place|park|lake|river|street|museum|sea|countryside',
      '장소',
      'visit|walk|enjoy|try|eat|hike|swim|explore|ride|take|see|recommend',
      '추천 활동',
      '장소의 특징과 방문자가 할 수 있는 활동을 짝지으세요.',
      '여행자의 관심사나 날씨에 따라 추천을 조정해 보세요.',
      'On a rainy afternoon, the covered market is a good place to start.',
    ],
    [
      '여행 중 변수',
      '경험',
      'Describe a time a trip took an unexpected turn. How did you respond, and how did it end?',
      1,
      'unexpected|suddenly|rain|storm|missed|delay|closed|cancel|lost|broke|problem|traffic|unfortunately|wrong|could not|couldn’t|instead',
      '예상 밖 사건',
      'decided|found|managed|had to|ended up|finally|in the end|changed|called|chose|took|returned|went back|booked',
      '행동·결과',
      '원래 계획과 변수가 생긴 순간을 구분해 보세요.',
      '어떤 대안을 왜 택했는지, 결과적으로 어땠는지 말하세요.',
      'We had to leave early, but we found a quiet café on the way back.',
    ],
    [
      '다음 여행 계획',
      '계획',
      'You are taking a friend on a trip next month. Explain your plan and what you will do if the weather changes.',
      1,
      'next month|will|going to|plan|want to|would like|hope to|intend|i’ll|we’ll',
      '앞으로의 계획',
      'if|in case|unless|instead|otherwise|backup|alternative',
      '조건·대안',
      '여행 계획을 먼저 밝히고 날씨가 달라질 때의 대안을 설명하세요.',
      '대안이 가능한 이유와 변경 시점을 친구에게 설명하세요.',
      'If it gets windy, we’ll take the train instead of the ferry.',
    ],
    [
      '투어 문의',
      '문의',
      'Call a tour company about a walking tour. Ask about at least three different details before booking.',
      6,
      'tour|walk|guide|booking|ticket|reservation|book',
      '투어 맥락',
      'could|can|what|when|where|how|do you|is there|would|may',
      '문의 표현',
      '출발 장소, 요금, 소요 시간처럼 다른 항목을 세 가지 물으세요.',
      '상대의 답을 들었다고 생각하고 한 가지 조건을 다시 확인하세요.',
      'Does the price include the ride back to the station?',
    ],
    [
      '투어 일정 변경',
      '대안',
      'Your train is running late and you will miss the tour. Call the organizer, explain what happened and offer two workable alternatives.',
      5,
      'late|delay|miss|train|cannot|can’t|stuck|traffic|problem|cancel',
      '변경 사유',
      'could|would|can|possible|instead|option|alternative|another|how about|reschedule|change',
      '변경 요청',
      '참석하지 못하는 사유와 실제로 다른 대안 두 가지를 말하세요.',
      '각 대안이 가능한 시각이나 필요한 조건을 붙여 확인을 요청하세요.',
      'Could I join at the second stop? I can be there by noon.',
    ],
    [
      '예약 문제 경험',
      '경험',
      'Recall a problem with a reservation or ticket. What went wrong, whom did you contact, and what was the outcome?',
      3,
      'reservation|ticket|booking|booked|flight|seat|hotel|table|wrong|cancel|mistake',
      '예약 상황',
      'called|asked|contacted|told|emailed|talked|spoke|explained|refund|changed|fixed|solved',
      '연락·해결',
      '문제가 생긴 순간부터 누구에게 도움을 청했는지 설명하세요.',
      '첫 시도가 실패했을 때 취한 행동과 최종 결과를 구체화하세요.',
      'The clerk checked my receipt and found the original booking.',
    ],
    [
      '달라진 동네',
      '비교',
      'How have public spaces in your area changed over the years? Explain a change and how it affects local people now.',
      4,
      'used to|before|years ago|past|previously|back then|old|was|were',
      '이전 모습',
      'now|today|these days|since then|currently|new|recently',
      '현재 모습',
      '같은 장소의 예전과 현재를 구체적인 장면으로 비교하세요.',
      '변화가 주민에게 준 이점과 아쉬운 점을 함께 설명하세요.',
      'There are more benches now, so older residents can stay longer.',
    ],
    [
      '공공장소의 문제',
      '의견',
      'Choose one problem people face in a public space nearby. What causes it? Give an example and suggest a realistic solution.',
      7,
      'problem|issue|crowd|trash|litter|noise|traffic|garbage|parking|pollution|dirty|safety|danger|waste|busy|noisy',
      '문제 상황',
      'should|could|need to|solution|suggest|recommend|would|solve|install|provide|better|more bins',
      '해결 방안',
      '문제의 원인과 그 영향을 보여 주는 실제 사례를 제시하세요.',
      '해결을 맡을 주체를 정하고 제안이 왜 효과가 있을지 설명하세요.',
      'The city could add bins near the gates where visitors leave the park.',
    ],
  ].map(([title, type, q, source, a, la, b, lb, ih, al, example], id) => ({
    id,
    title,
    type,
    q,
    source,
    a,
    la,
    b,
    lb,
    ih,
    al,
    example,
  }));
  const sets = { short: [1, 5, 8, 11, 14], full: tasks.map((t) => t.id) };
  // Weak content cues only. A failed match calls for a replay, not a lower score.
  const topics = [
    '',
    'home|house|room|bedroom|kitchen|apartment|balcony|garden|window|sofa|chair|couch|desk|bed|corner|living room|patio',
    'weekday|weekend|weeknight|friday|saturday|sunday|after work|evening|day off',
    'house|home|apartment|room|live|neighborhood|moved|flat|dorm|bedroom|kitchen|place',
    'music|song|listen|album|singer|track|playlist|pop|rock|rap|jazz|rhythm|band|beat',
    'music|song|listen|album|singer|track|playlist|pop|rock|rap|jazz|rhythm|band|beat|trot',
    'show|artist|concert|perform|stage|band|song|dance|singer|audience|festival|video|crowd',
    'trip|visit|walk|city|place|town|beach|park|mountain|sea|island|tourist|tour|museum|travel|street|river',
    'vacation|trip|travel|journey|ride|flight|airport|plane|drive|drove|hotel|train|visit|tour|beach|city|camp|bus|station|holiday|ticket|hike|road',
    'trip|travel|friend|hotel|weather|rain|snow|tour|forecast|visit|airport|beach|museum|storm|plan|sunny',
    'walk|tour|guide|trip|book|ticket|reservation|price|pick up',
    'train|delay|late|tour|guide|station|book|reservation|ticket|refund|reschedule|miss',
    'reserve|book|ticket|seat|reservation|hotel|flight|table|cancel|refund',
    'space|street|park|neighborhood|area|public|city|town|playground|road|sidewalk|library|trail|people|resident|community',
    'public|park|city|street|community|town|sidewalk|resident|people|neighborhood|trash|litter|traffic|noise|pollution|crowd|waste|garbage|parking|road|library',
  ];
  const clean = (s) =>
    s
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .match(/[a-z]+(?:'[a-z]+)*/g) || [];
  const match = (s, p) =>
    s.match(new RegExp('\\b(?:' + p.replace(/’/g, "'") + ')(?:s|es|ed|ing)?\\b'))?.[0] || '';
  const connect = [
    'because|as a result|since|so|that is why|which is why',
    'but|whereas|unlike|although|instead|on the other hand|however',
    'after|before|first|then|later|finally|in the end|eventually|once',
    'when|if|while|unless|as soon as|in case',
    'for example|such as|for instance|especially|which|where',
  ];
  const times = [
    'was|were|had|did|went|chose|found|got|took|left|met|saw|felt|made|came|bought|gave|came|spent|lost|told|grew|used to|[a-z]{3,}ed',
    'now|usually|these days|is|are|am|i live|i work|i like|prefer|every day|currently',
    'will|i’ll|we’ll|going to|plan to|tomorrow|next time|next month|next week',
  ];
  const detail =
    'for example|for instance|one day|last|ago|at the|near|next to|across|every|during|while|before|after|when i|hours|minutes|yesterday|on my|in my|morning|evening|friend|parents|sister|brother|weekend|by the|around|named|one time|on saturday';
  const ask = [
    'cost|price|fee|rates|how much|pay',
    'when|time|start|hour|schedule|long|duration',
    'where|location|meeting point|meet|place',
    'cancel|refund|change',
    'bring|wear|shoes|equipment',
    'food|lunch|dinner|meal',
    'language|english|korean',
    'available|space|spot|capacity|how many',
  ];
  const options = [
    'later|tomorrow|another day|another time|different time|reschedule|next day|another tour|next tour|afternoon|evening|next week|saturday|sunday|friday',
    'refund|money back|cancel',
    'catch up|second stop|join|meeting point|meet you|halfway|next stop',
    'voucher|credit|coupon',
    'transfer|friend|someone else|another person',
    'online|virtual|video',
    'private|separate|self guided',
  ];
  function classify(t, a, corrected, known) {
    const list = clean(corrected || a.words.map((w) => w.text).join(' ')),
      s = list.join(' '),
      n = list.length;
    const hints = [];
    function cueMatch(pattern) {
      const direct = match(s, pattern);
      if (direct || corrected || !known || !t.id || !match(s, topics[t.id])) return direct;
      for (const target of pattern.split('|')) {
        if (!/^[a-z]{4,}$/.test(target)) continue;
        const phones = known(target);
        if (!phones || typeof phones !== 'string') continue;
        for (let i = 0; i < list.length; i++) {
          const split = target.length >= 7 && list[i] + list[i + 1] === target;
          if (split || known(list[i]) === phones) {
            const seen = split ? list[i] + ' ' + list[i + 1] : list[i];
            hints.push(seen + ' → ' + target);
            return seen;
          }
        }
      }
      return '';
    }
    const hits = (patterns) => patterns.map(cueMatch).filter(Boolean);
    const [first, second] = [t.a, t.b].map(cueMatch);
    const specific = match(s, detail),
      causal = match(s, connect[0]);
    const links = connect
      .map((p, i) => ({ label: ['인과', '대조', '순서', '조건', '구체화'][i], match: match(s, p) }))
      .filter((x) => x.match);
    const clock = times
      .map((p, i) => ({ label: ['과거', '현재', '미래'][i], match: match(s, p) }))
      .filter((x) => x.match);
    const evidence = [
      { label: t.la, match: first },
      { label: t.lb, match: second },
    ];
    let extra = specific,
      extraLabel = '장면·세부 정보',
      advanced = !!(causal && specific);
    if (t.type === '비교') {
      extra = match(
        s,
        'because|since|so|as a result|changed|made me|help|why|reason|started|led to',
      );
      extraLabel = '변화의 계기·영향';
      advanced = !!(specific && extra);
    }
    if (t.type === '경험') {
      extra = match(
        s,
        'in the end|finally|eventually|since then|felt|glad|relieved|result|learned|managed|turned out|ended up|after that|realized|so we|so i',
      );
      extraLabel = '결과·소감';
      advanced = !!(extra && clock.some((x) => x.label === '과거') && specific);
    }
    if (t.type === '계획') {
      extra = match(
        s,
        'by|at|before|after|minutes|hour|because|since|so that|early|morning|evening',
      );
      extraLabel = '시점·이유';
      advanced = !!extra;
    }
    if (t.type === '의견') {
      extra = causal;
      extraLabel = '원인·결과';
      advanced = !!(specific && extra);
      evidence.push({ label: '사례 단서', match: specific });
    }
    if (t.type === '문의' || t.type === '대안') {
      const isAsk = t.type === '문의',
        parts = hits(isAsk ? ask : options),
        min = isAsk ? 3 : 2;
      const what = isAsk ? '문의 항목' : '대안 종류';
      evidence.push({
        label: what + ' ' + parts.length + ' / ' + min,
        match: parts.join(', '),
        missing: parts.length < min,
      });
      extra = match(
        s,
        'by noon|by [a-z]+ o.clock|confirm|if|would that|let me know|before|within|minutes|at [a-z]+|by then|because|so that|available|able to|can be there|in time',
      );
      extraLabel = '실행 조건·확인';
      advanced = !!extra;
    }
    const core = evidence.every((x) => x.match && !x.missing);
    evidence.push({ label: extraLabel, match: extra });
    const missing = evidence.filter((x) => !x.match || x.missing).map((x) => x.label);
    const chunks = list.slice(3).map((_, i) => list.slice(i, i + 4).join(' '));
    const flags = [];
    if (hints.length && !a.hintsConfirmed) flags.push('인식 후보 확인 필요');
    if (n < 24 || a.words.length < 24 || a.duration < 12) flags.push('발화 분량 부족');
    if (t.id && (!match(s, topics[t.id]) || (!first && !second)))
      flags.push('질문과 관련된 표현 미확인');
    if ((n && new Set(chunks).size < chunks.length * 0.68) || new Set(list).size < 12)
      flags.push('반복이 많음');
    if (
      a.noisy ||
      a.clipped ||
      a.quiet ||
      (!corrected && known && a.words.filter((w) => !known(w.text)).length > a.words.length * 0.32)
    )
      flags.push('녹음·인식 상태 확인 필요');
    const original = clean(t.q).join(' ');
    if (s.includes(original) && n <= clean(t.q).length + 12) flags.push('질문 반복');
    const valid = !flags.length && t.id !== 0;
    const developed = valid && core && links.length >= 2 && new Set(list).size >= 22;
    const strong = !!(developed && advanced && links.length >= 3 && new Set(list).size >= 30);
    // Session-only duplicate hint. Never persist this value or the transcript.
    let key = 0;
    for (const ch of clean(a.words.map((w) => w.text).join(' ')).join(' '))
      key = (Math.imul(key, 31) + ch.charCodeAt(0)) | 0;
    const why =
      t.id === 0
        ? '준비 문항입니다. 자기소개는 종합 예상에서 제외해요.'
        : flags.length
          ? flags.join(' · ') + ' 때문에 범위 판단을 보류합니다.'
          : missing.length
            ? '‘' + missing.join('’, ‘') + '’ 단서가 충분한지 다시 들어 보세요.'
            : '요청한 요소와 관련된 표현을 찾았어요. 각각의 내용이 서로 이어지는지 확인해 보세요.';
    const band =
      t.id === 0
        ? '준비 문항'
        : !valid
          ? '판단 보류'
          : strong
            ? 'IH ~ AL'
            : developed || (core && links.length)
              ? 'IM ~ IH'
              : 'IM권 또는 이하';
    return {
      band,
      why,
      hints,
      evidence,
      links,
      times: clock,
      ih: t.ih,
      al: t.al,
      example: t.example,
      source: t.source,
      longest: a.pauses.slice().sort((x, y) => y.len - x.len)[0],
      summary: {
        id: t.id,
        key,
        valid,
        core,
        developed,
        strong,
        band,
        missing,
        flags,
        times: clock.map((x) => x.label),
        duration: Math.floor(a.duration * 10) / 10,
        pauses: a.pauses.length,
        words: a.words.length,
      },
    };
  }
  function aggregate(ids, answers) {
    const target = ids.filter((id) => id !== 0),
      all = target.map((id) => answers[id]).filter(Boolean);
    const repeats = all
      .filter((r) => r.key != null && all.some((o) => o !== r && o.key === r.key))
      .map((r) => r.id);
    const ok = all.filter((r) => r.valid && !repeats.includes(r.id));
    const count = (f) => ok.filter(f).length,
      developed = count((r) => r.developed),
      strong = count((r) => r.strong);
    const missing = target.filter((id) => !answers[id]?.valid || repeats.includes(id)),
      skills = [...new Set(ok.map((r) => tasks[r.id].type))];
    const complete = ids.every((id) => answers[id]);
    const enough = complete && ok.length >= Math.ceil(target.length * 0.75) && skills.length >= 3;
    const keySkills = ['비교', '경험', '대안'];
    const consistent = keySkills.every((k) =>
      ok.some((r) => tasks[r.id].type === k && r.developed),
    );
    const dates = [...new Set(ok.flatMap((r) => r.times))];
    const robust =
      consistent &&
      dates.length === 3 &&
      strong >= Math.ceil(target.length * 0.5) &&
      developed >= Math.ceil(target.length * 0.75);
    const band = !enough
      ? '판단 보류'
      : robust
        ? 'IH ~ AL'
        : developed >= Math.ceil(target.length * 0.5)
          ? 'IM ~ IH'
          : 'IM권 또는 이하';
    const weak = [
      ...missing,
      ...ok.filter((r) => !r.developed).map((r) => r.id),
      ...ok.filter((r) => r.developed && !r.strong).map((r) => r.id),
    ];
    const absent = ['과거', '현재', '미래'].filter((t) => !dates.includes(t));
    let note = !complete
      ? '남은 문항에 답하면 전체 범위를 확인할 수 있어요.'
      : !enough
        ? '서로 다른 유형의 유효한 답변이 부족합니다. 건너뛰거나 판단을 보류한 문항부터 다시 말해 보세요.'
        : !consistent
          ? '비교·경험·대안 제시 중 과제와 연결 표현을 함께 확인하지 못한 유형이 있습니다.'
          : absent.length
            ? '아직 ' + absent.join('·') + ' 표현 단서를 확인하지 못했습니다.'
            : '비교·경험·대안 제시에서 설명을 이어 가는 단서가 보였습니다. 낯선 주제에서도 재현해 보세요.';
    if (repeats.length)
      note = '인식문이 같은 ' + repeats.length + '개 답변을 종합에서 제외했습니다. ' + note;
    return {
      band,
      note,
      weak,
      dates,
      skills,
      developed,
      strong,
      valid: ok.length,
      total: target.length,
      complete,
      repeats,
    };
  }
  return { tasks, sets, sources, rows, classify, aggregate, clean };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = Studio2;
