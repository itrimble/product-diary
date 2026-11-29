import test from 'node:test';
import assert from 'node:assert/strict';
import { videoProblems } from '../bin/video-policy.mjs';

const date = '2026-11-27';
const assets = new Set(['comparison.jpg', 'comparison.mp4']);
const good = '<video controls preload="none" playsinline poster="/assets/2026-11-27/comparison.jpg"><source src="/assets/2026-11-27/comparison.mp4" type="video/mp4"></video>\n*The comparison captured November 28, 2026.*';
test('accepts a local, captioned, opt-in video', () => assert.deepEqual(videoProblems(good, date, assets), []));
test('rejects autoplay and absent controls', () => assert.ok(videoProblems(good.replace('controls', 'autoplay'), date, assets).some(x => x.includes('controls'))));
test('rejects missing and remote media', () => {
  assert.ok(videoProblems(good, date, new Set()).length >= 2);
  assert.ok(videoProblems(good.replace('/assets/2026-11-27/comparison.mp4', 'https://example.com/a.mp4'), date, assets).length);
  assert.ok(videoProblems(good.replace('<video controls', '<video src="https://example.com/a.mp4" controls'), date, assets).length);
});
test('rejects missing captions and wrong dates', () => {
  assert.ok(videoProblems(good.split('\n')[0], date, assets).some(x => x.includes('caption')));
  assert.ok(videoProblems(good.replace('November 28, 2026', 'recently'), date, assets).some(x => x.includes('caption')));
  assert.ok(videoProblems(good, '2026-11-28', assets).length >= 2);
});
