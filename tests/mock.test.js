const test = require('node:test');
const assert = require('node:assert/strict');
const { classify, aggregate, tasks, sets, rows, sources, clean } = require('../assets/studio2.js');
const sample = (id, text, more = {}) =>
  classify(
    tasks[id],
    { duration: 30, pauses: [], words: clean(text).map((text) => ({ text })), ...more },
    null,
    () => true,
  );
const inputs = [
  [
    1,
    'After work I like the chair by my bedroom window because it is next to my little bookshelf. When it gets dark I turn on the lamp and read there, but in the morning I sit there quietly and listen to the birds outside.',
  ],
  [
    5,
    'When I was a kid I used to listen to pop music in the car with my parents. Now I prefer jazz because I started playing the piano after school, but I still like those old songs because they remind me of family trips.',
  ],
  [
    8,
    'I was on a trip to the beach with my sister. We planned to swim but it started to rain as soon as we arrived. I felt disappointed because the tickets were expensive. Then we found a museum nearby and in the end I was glad we had changed our plans.',
  ],
  [
    11,
    'Hi, my train was delayed so I will miss the tour. Could I join you at the second stop instead? I can be there by noon. If that is too late I would like to reschedule for tomorrow because I am staying in town all week. Please confirm the new time.',
  ],
  [
    14,
    'People in our city leave trash in the park because there are no bins near the gates. For example I saw bottles on the grass after a festival last week. I think the city should install bins there so visitors can easily throw things away before they go home.',
  ],
];
const answers = Object.fromEntries(inputs.map(([i, t]) => [i, sample(i, t).summary]));
test('all questions carry a valid reference and run without a dictionary', () => {
  assert.equal(tasks.length, 15);
  assert.equal(rows.length, 10);
  assert.equal(new Set(sources.map((s) => s[0])).size, 6);
  for (const t of tasks) {
    assert(sources[t.source]);
    assert.equal(sample(t.id, 'hello').band, t.id ? '판단 보류' : '준비 문항');
  }
});
test('short set with complementary time frames and all key skills', () => {
  const result = aggregate(sets.short, answers);
  assert.equal(result.valid, 5);
  assert.equal(result.band, 'IH ~ AL');
});
test('one fluent recording cannot stand in for a full session', () => {
  const all = Object.fromEntries(sets.short.map((id) => [id, sample(id, inputs[2][1]).summary]));
  const r = aggregate(sets.short, all);
  assert.equal(r.band, '판단 보류');
  assert.equal(r.repeats.length, 5);
  assert.equal(all[5].valid, false);
});
test('an incomplete or skipped session cannot produce the top range', () => {
  assert.equal(aggregate(sets.full, answers).band, '판단 보류');
  assert.equal(aggregate(sets.short, { ...answers, 11: { skip: true, id: 11 } }).band, 'IM ~ IH');
  assert.equal(
    aggregate(sets.short, { ...answers, 11: { skip: true }, 14: { skip: true } }).band,
    '판단 보류',
  );
});
test('two fillers do not count as two solutions', () => {
  const one = sample(
    11,
    'My train was delayed and I will miss my tour. Can you please give me a refund? Um so uh a refund is what I want. I am sorry about the delay.',
  );
  assert(!one.summary.core);
  assert(answers[11].core);
  assert(one.summary.missing.some((s) => s.includes('1 / 2')));
});
test('different requests matter more than repeating the same question', () => {
  const q = sample(
    10,
    'Hello I am calling to book a walking tour next week. What does it cost? How much do I pay? Can you tell me the price of a ticket please?',
  );
  assert.equal(q.summary.core, false);
  const q2 = sample(
    10,
    'Hello I am calling to book a walking tour next week. How much does it cost? Where do we meet and when does the tour start?',
  );
  assert(q2.summary.core);
});
test('short, clipped, echoed and off-topic answers are held back', () => {
  for (const c of [
    sample(1, inputs[0][1], { duration: 3 }),
    sample(1, inputs[0][1], { clipped: true }),
    sample(5, tasks[5].q),
    sample(5, inputs[2][1]),
  ])
    assert.equal(c.band, '판단 보류');
});
test('a warm-up alone is not scored, summaries omit words of answer', () => {
  assert.equal(sample(0, inputs[0][1]).band, '준비 문항');
  assert(!JSON.stringify(answers).includes('museum'));
});

test('a cue recovery is transparent, context-bound and disabled after correction', () => {
  const dict = { rain: 'R EY1 N', rein: 'R EY1 N', tomorrow: 'T AH0 M AA1 R OW2' };
  const known = (x) => dict[x] || null;
  const run = (id, s, fix) =>
    classify(
      tasks[id],
      { duration: 25, pauses: [], words: clean(s).map((text) => ({ text })) },
      fix,
      known,
    );
  const story = inputs[2][1].replace('rain', 'rein');
  const email = inputs[3][1].replace('reschedule', 'reschetule').replace('tomorrow', 'to morrow');
  assert.deepEqual(run(8, story).hints, ['rein → rain']);
  assert(run(11, email).hints.includes('to morrow → tomorrow'));
  assert.deepEqual(run(8, story, story).hints, []);
  assert.deepEqual(run(8, 'rein is not part of this topic').hints, []);
});

test('phonetic suggestions require confirmation before contributing to an estimate', () => {
  const story = inputs[2][1].replace('rain', 'rein');
  const a = { duration: 25, pauses: [], words: clean(story).map((text) => ({ text })) };
  const known = (x) => (['rain', 'rein'].includes(x) ? 'R EY1 N' : x);
  assert.equal(classify(tasks[8], a, null, known).band, '판단 보류');
  assert(classify(tasks[8], { ...a, hintsConfirmed: true }, null, known).summary.valid);
});

