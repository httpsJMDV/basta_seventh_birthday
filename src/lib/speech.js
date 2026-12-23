// Reads the letter aloud with the phone's own Filipino voice, if it has one.
const LANGUAGE = 'fil-PH';
const VOICE_WAIT = 1500;

const synth = window.speechSynthesis;

function pickVoice() {
  const voices = synth.getVoices().filter(({ lang }) => /^(fil|tl)([-_]|$)/i.test(lang));
  return voices.find((voice) => voice.localService) || voices[0] || null;
}

/** Finds a Filipino voice. Resolves with null if the phone has none. */
export function findVoice() {
  if (!synth || !window.SpeechSynthesisUtterance) return Promise.resolve(null);
  return new Promise((resolve) => {
    const finish = () => resolve(pickVoice());
    if (pickVoice()) finish();
    synth.onvoiceschanged = () => pickVoice() && finish();
    setTimeout(finish, VOICE_WAIT); // the list can load late
  });
}

/** Speaks the text in a light, kitten-like voice. Returns a function that stops it. */
export function speak(text, voice, onDone) {
  const speech = new SpeechSynthesisUtterance(text);
  let isOver = false;
  const finish = () => {
    if (isOver) return;
    isOver = true;
    clearTimeout(guard);
    onDone();
  };
  // Some phones never report the end, so move on after a generous time.
  const guard = setTimeout(finish, 5000 + text.length * 160);

  speech.voice = voice;
  speech.lang = voice.lang || LANGUAGE;
  speech.pitch = 1.4;
  speech.rate = 0.95;
  speech.onend = finish;
  speech.onerror = finish;
  synth.cancel();
  synth.speak(speech);

  return () => {
    isOver = true;
    clearTimeout(guard);
    synth.cancel();
  };
}
