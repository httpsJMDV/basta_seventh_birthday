// Watches how smoothly the start screen runs. A phone that struggles gets fewer
// decorations, so the photos, music and letter always stay smooth.
const SETTLE_TIME = 800;
const TEST_TIME = 1500;
const SLOWEST_GOOD_FRAME = 28; // milliseconds, about 35 frames a second

export const isLite = () => document.documentElement.classList.contains('lite');

export function checkSpeed() {
  if (isLite()) return () => {};
  const startedAt = performance.now() + SETTLE_TIME;
  let frames = 0;
  let request;

  function count(now) {
    if (now > startedAt) frames += 1;
    if (now < startedAt + TEST_TIME) {
      request = requestAnimationFrame(count);
    } else if (TEST_TIME / frames > SLOWEST_GOOD_FRAME) {
      document.documentElement.classList.add('lite');
    }
  }

  request = requestAnimationFrame(count);
  return () => cancelAnimationFrame(request);
}
