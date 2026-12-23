// Plays the song during the show, and pauses it for videos with their own sound.
const VOLUME = 0.8;
const SOFT_VOLUME = 0.15; // while the kitten is talking
const FADE_STEP = 0.08;
const FADE_INTERVAL = 40;

const audio = new Audio();
audio.loop = true;

let isWanted = false; // the show is running and not paused
let isQuiet = false; // a video with its own sound is playing
let isSoft = false;
let fadeTimer = null;

function play() {
  const playing = audio.play();
  // The song may still be loading. setSong() tries again when it is ready.
  if (playing) playing.catch(() => {});
}

function fadeTo(target, onDone) {
  clearInterval(fadeTimer);
  fadeTimer = setInterval(() => {
    const step = target > audio.volume ? FADE_STEP : -FADE_STEP;
    if (Math.abs(target - audio.volume) <= FADE_STEP) {
      clearInterval(fadeTimer);
      audio.volume = target;
      if (onDone) onDone();
    } else {
      audio.volume += step;
    }
  }, FADE_INTERVAL);
}

function update() {
  if (isWanted && !isQuiet) {
    if (audio.paused) play();
    fadeTo(isSoft ? SOFT_VOLUME : VOLUME);
  } else {
    fadeTo(0, () => audio.pause());
  }
}

export function setSong(address) {
  if (audio.src) return;
  audio.src = address;
  if (isWanted && !isQuiet) play();
}

/** Starts the song from the beginning. Call this during a tap. */
export function restart() {
  isWanted = true;
  isQuiet = false;
  isSoft = false;
  clearInterval(fadeTimer);
  audio.volume = VOLUME;
  if (audio.src) audio.currentTime = 0;
  else audio.load(); // done during the tap, so older phones let it play later
  play();
}

export function start() {
  isWanted = true;
  update();
}

export function pause() {
  isWanted = false;
  update();
}

export function setQuiet(quiet) {
  if (quiet === isQuiet) return;
  isQuiet = quiet;
  update();
}

export function setSoft(soft) {
  if (soft === isSoft) return;
  isSoft = soft;
  update();
}
