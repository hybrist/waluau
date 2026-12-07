import { test, expect } from '@playwright/test';
import { openGame, beginHeist } from './game-driver.js';

// The theme streams through `new Audio(url)`, and such an element never enters
// the document, so a player-level test cannot query it. Recording construction
// is the only seam: everything asserted afterwards is the state the host set.
async function recordStreams(page) {
  await page.addInitScript(() => {
    const Original = window.Audio;
    window.__anteStreams = [];
    window.Audio = function RecordingAudio(...args) {
      const element = new Original(...args);
      window.__anteStreams.push(element);
      return element;
    };
    window.Audio.prototype = Original.prototype;
  });
}

function themeState(page) {
  return page.evaluate(() => {
    const streams = window.__anteStreams ?? [];
    const element = streams.find((audio) => audio.src.includes('ante-theme'));
    if (element == null) return null;
    return {
      loop: element.loop,
      paused: element.paused,
      volume: element.volume,
      currentTime: element.currentTime,
    };
  });
}

test('the heist theme loops under the duel once the run begins', async ({ page }) => {
  await recordStreams(page);
  const canvas = await openGame(page);
  await beginHeist(page, canvas);

  // The stream is awaited after the loading gate opens, so the board can be
  // ready a moment before the theme arrives.
  await expect.poll(() => themeState(page), { timeout: 20_000 }).not.toBeNull();

  const started = await themeState(page);
  expect(started.loop).toBe(true);
  expect(started.paused).toBe(false);
  expect(started.volume).toBeCloseTo(0.3, 2);

  // Looping and unpaused is what the host was told; a clock that moves is the
  // evidence the browser accepted it.
  await expect
    .poll(async () => (await themeState(page)).currentTime, { timeout: 10_000 })
    .toBeGreaterThan(0);
});
