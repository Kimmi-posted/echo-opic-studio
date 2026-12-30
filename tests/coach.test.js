'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { evaluate, review } = require('../assets/coach.js');
const travel =
  'Last summer I went to the beach with my sister. We planned to swim but the rain started as soon as we arrived. At first I was upset because it had taken us three hours to drive there. Then we found a small museum nearby. In the end I was glad we had decided to change our plans.';
const speech = (text, opts = {}) => ({
  words: text
    .toLowerCase()
    .replace(/[.?,]/g, '')
    .split(/\s+/)
    .map((text) => ({ text })),
  duration: 29,
  pauses: [],
  ...opts,
});
const result = (text, idx = 2, opts = {}, fix = '', known = () => true) =>
  evaluate(speech(text, opts), idx, 'Tell me about a trip.', fix, known);
test('a developed response surfaces the actual words, never a single AL rating', () => {
  const a = result(travel);
  assert.equal(a.band, 'IH ~ AL');
  assert.equal(a.evidence[1].match, 'upset');
  assert.match(a.al, /대안/);
  assert(!JSON.stringify(a.summary).includes('museum'));
});
test('insufficient evidence suppresses the estimate', () => {
  for (const r of [
    result('I like to travel.'),
    result(travel, 2, { duration: 8 }),
    result(travel, 2, { clipped: true }),
    result(travel, 2, { noisy: true }),
    result(travel, 2, {}, '', () => false),
    result(travel, 8),
    result('I went to the beach '.repeat(12)),
  ])
    assert.equal(r.band, '판단 보류');
});
test('task changes the coaching plan', () => {
  const reservation = result(
    'I have a dinner reservation for two this evening but I cannot come because my train was delayed. Could we come at eight instead or would Saturday be better for you?',
    7,
  );
  assert(reservation.task);
  assert.match(reservation.al, /제안/);
  const hotel = result(
    'Hello I need a room for two nights next weekend. How much does it cost and is breakfast included in the rate? Is there a parking lot near the hotel?',
    8,
  );
  assert(hotel.task);
  assert.match(hotel.evidence[1].match, /parking/);
});
test('correction reuses the same audio and does not change the original transcript', () => {
  const sample = speech(travel.replace('upset', 'tired').replace('glad', 'ready'));
  assert(!evaluate(sample, 2, '', '', () => true).task);
  assert(evaluate(sample, 2, '', travel, () => true).task);
  assert(sample.words.some((w) => w.text === 'tired'));
});
test('a large amount of pausing limits the upper range, WPM alone does not decide', () => {
  assert.equal(result(travel, 2, { pauses: [{ at: 10, len: 7 }] }).band, 'IM ~ IH');
  assert.equal(result(travel, 2, { duration: 47 }).band, result(travel).band);
});
test('custom questions have limited task matching', () => {
  assert.notEqual(result(travel, -1).band, 'IH ~ AL');
});
test('cross-topic feedback excludes duplicates and invalid samples', () => {
  const s = result(travel).summary;
  assert.match(review([s, s, null, { ...s, idx: 4, valid: false }]), /1개/);
  assert.equal(review([null, { ...s, idx: -1 }]), '');
});
test('all stock prompts produce both target drills', () => {
  for (let i = 0; i < 10; i++) {
    const a = result(travel, i);
    assert(a.ih && a.al && a.example);
  }
});
