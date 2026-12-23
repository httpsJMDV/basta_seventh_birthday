// Plays the kitten's voice. Each part of the letter is its own small sound file.
const audio = new Audio();

/** Call this during a tap, because older phones only allow sound after one. */
export function prepareVoice() {
  audio.load();
}

/** Plays one part. Calls onFail if the phone cannot play it. Returns a stop function. */
export function say(address, onDone, onFail) {
  audio.onended = onDone;
  audio.onerror = onFail;
  audio.src = address;
  const playing = audio.play();
  if (playing) playing.catch((error) => error.name === 'NotAllowedError' && onFail());

  return () => {
    audio.onended = null;
    audio.onerror = null;
    audio.pause();
  };
}
