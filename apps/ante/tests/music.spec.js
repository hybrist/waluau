import { test, expect } from '@playwright/test';
import { openGame, waitForMenu, beginHeist } from './game-driver.js';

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

test('the theme starts on the menu and carries into the duel', async ({ page }) => {
  await recordStreams(page);
  const canvas = await openGame(page);
  await waitForMenu(canvas);

  // The stream is awaited after the loading gate opens, so the menu can be up
  // a moment before the theme arrives.
  await expect.poll(() => themeState(page), { timeout: 20_000 }).not.toBeNull();

  // Loaded but silent: browser policy gives no sound before a gesture, and
  // the game has had none yet.
  expect((await themeState(page)).paused).toBe(true);

  // Moving down the menu is a real gesture and starts no run, so it isolates
  // "the theme plays on the menu" from "the theme plays in a duel".
  await canvas.focus();
  await page.keyboard.press('ArrowDown');

  await expect
    .poll(async () => (await themeState(page)).paused, { timeout: 10_000 })
    .toBe(false);

  const started = await themeState(page);
  expect(started.loop).toBe(true);
  expect(started.volume).toBeCloseTo(0.55, 2);

  // Looping and unpaused is what the host was told; a clock that moves is the
  // evidence the browser accepted it.
  await expect
    .poll(async () => (await themeState(page)).currentTime, { timeout: 10_000 })
    .toBeGreaterThan(0);

  // Beginning a run unlocks audio again for the flip cue. That must not
  // restart the bed or cut it off.
  const beforeRun = (await themeState(page)).currentTime;
  await beginHeist(page, canvas);
  const duringDuel = await themeState(page);
  expect(duringDuel.paused).toBe(false);
  expect(duringDuel.currentTime).toBeGreaterThanOrEqual(beforeRun);
});
