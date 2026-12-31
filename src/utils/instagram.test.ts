import assert from 'node:assert/strict';
import test from 'node:test';
import { calcAvgEngagement, getEmbedUrl, parseProfileInput } from './instagram.ts';

test('parseProfileInput accepts full Instagram URLs and handles with or without @', () => {
  assert.equal(parseProfileInput('https://www.instagram.com/iainfinito/'), '@iainfinito');
  assert.equal(parseProfileInput('iainfinito'), '@iainfinito');
  assert.equal(parseProfileInput('@iainfinito'), '@iainfinito');
  assert.equal(parseProfileInput('https://www.instagram.com/p/ABC123/'), null);
  assert.equal(parseProfileInput('   '), null);
});

test('getEmbedUrl builds /p/ and /reel/ embed URLs', () => {
  assert.equal(
    getEmbedUrl('https://www.instagram.com/p/CxYz123/?igsh=abc'),
    'https://www.instagram.com/p/CxYz123/embed/',
  );
  assert.equal(
    getEmbedUrl('https://www.instagram.com/reel/R987_ab/'),
    'https://www.instagram.com/reel/R987_ab/embed/',
  );
  assert.equal(getEmbedUrl('https://example.com/foo'), null);
});

test('calcAvgEngagement computes (likes + comments) / followers percentage', () => {
  const pct = calcAvgEngagement(
    [
      { likes: 150, comments: 50 },
      { likes: 80, comments: 20 },
    ],
    1000,
  );
  assert.equal(pct, 15);
  assert.equal(calcAvgEngagement([], 1000), null);
  assert.equal(calcAvgEngagement([{ likes: 10, comments: 0 }], 0), null);
});
