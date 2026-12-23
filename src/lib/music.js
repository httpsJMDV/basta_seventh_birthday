// An original birthday tune, played by the browser, so there is no song file.
const BEAT = 60 / 116;
const REST = 0;

// One line for each bar, written as [note number, beats].
// prettier-ignore
const MELODY = [
  [67, 0.5], [72, 0.5], [76, 1], [74, 0.5], [72, 0.5], [76, 1],
  [69, 0.5], [72, 0.5], [76, 1.5], [74, 0.5], [72, 1],
  [77, 1], [76, 0.5], [74, 0.5], [72, 1], [69, 1],
  [71, 0.5], [74, 0.5], [79, 1.5], [77, 0.5], [74, 1],
  [76, 1], [79, 1], [76, 0.5], [74, 0.5], [72, 1],
  [71, 0.5], [76, 0.5], [79, 1], [76, 1], [74, 1],
  [77, 0.5], [76, 0.5], [74, 1], [71, 0.5], [74, 0.5], [79, 1],
  [76, 0.5], [74, 0.5], [72, 2], [REST, 1],
  [81, 1], [79, 0.5], [77, 0.5], [76, 1], [77, 1],
  [79, 1], [77, 0.5], [76, 0.5], [74, 1], [71, 1],
  [76, 0.5], [79, 0.5], [83, 1], [79, 1], [76, 1],
  [72, 0.5], [76, 0.5], [81, 1.5], [79, 0.5], [76, 1],
  [77, 1], [81, 1], [79, 0.5], [77, 0.5], [76, 1],
  [74, 0.5], [76, 0.5], [77, 1], [79, 1], [83, 1],
  [84, 1.5], [79, 0.5], [76, 1], [79, 1],
  [72, 3], [REST, 1]
];

// One chord and one bass note for each bar.
const C = [60, 64, 67];
const AM = [57, 60, 64];
const F = [57, 60, 65];
const G = [59, 62, 67];
const EM = [59, 64, 67];
const CHORDS = [C, AM, F, G, C, EM, G, C, F, G, EM, AM, F, G, C, C];
const BASS = [48, 45, 41, 43, 48, 40, 43, 48, 41, 43, 40, 45, 41, 43, 48, 48];

const NOTES = createNotes();
let audio = null;
let output = null;
let noise = null;
let timer = null;
let nextNote = 0;
let loopStart = 0;

function createNotes() {
  const notes = [];
  let beat = 0;

  MELODY.forEach(([pitch, beats]) => {
    if (pitch !== REST) notes.push({ beat, pitch, beats, volume: 0.16, wave: 'triangle' });
    beat += beats;
  });
  CHORDS.forEach((chord, bar) => {
    const start = bar * 4;
    [0, 2].forEach((offset) =>
      notes.push({
        beat: start + offset,
        pitch: BASS[bar],
        beats: 1,
        volume: 0.2,
        wave: 'triangle'
      })
    );
    [1, 3].forEach((offset) =>
      chord.forEach((pitch) =>
        notes.push({ beat: start + offset, pitch, beats: 0.4, volume: 0.05, wave: 'sine' })
      )
    );
  });
  // Soft jingle bells on every half beat, a little louder on the beat.
  for (let half = 0; half < CHORDS.length * 8; half += 1) {
    notes.push({ beat: half / 2, isBell: true, volume: half % 2 ? 0.035 : 0.07 });
  }
  return notes.sort((a, b) => a.beat - b.beat);
}

function createNoise() {
  const buffer = audio.createBuffer(1, audio.sampleRate * 0.15, audio.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i += 1) samples[i] = Math.random() * 2 - 1;
  return buffer;
}

function playBell(note) {
  const start = Math.max(loopStart + note.beat * BEAT, audio.currentTime);
  const source = audio.createBufferSource();
  const filter = audio.createBiquadFilter();
  const volume = audio.createGain();

  source.buffer = noise;
  filter.type = 'highpass';
  filter.frequency.value = 7000;
  volume.gain.setValueAtTime(note.volume, start);
  volume.gain.exponentialRampToValueAtTime(0.001, start + 0.12);
  source.connect(filter);
  filter.connect(volume);
  volume.connect(output);
  source.start(start);
}

function playNote(note) {
  const start = Math.max(loopStart + note.beat * BEAT, audio.currentTime);
  const end = start + note.beats * BEAT + 0.25;
  const oscillator = audio.createOscillator();
  const volume = audio.createGain();

  oscillator.type = note.wave;
  oscillator.frequency.value = 440 * 2 ** ((note.pitch - 69) / 12);
  volume.gain.setValueAtTime(0.001, start);
  volume.gain.linearRampToValueAtTime(note.volume, start + 0.015);
  volume.gain.exponentialRampToValueAtTime(0.001, end);
  oscillator.connect(volume);
  volume.connect(output);
  oscillator.start(start);
  oscillator.stop(end + 0.02);
}

// Lines up the next half second of notes, and loops at the end.
function scheduleNotes() {
  const limit = audio.currentTime + 0.5;
  while (loopStart + NOTES[nextNote].beat * BEAT < limit) {
    const note = NOTES[nextNote];
    if (note.isBell) playBell(note);
    else playNote(note);
    nextNote += 1;
    if (nextNote === NOTES.length) {
      nextNote = 0;
      loopStart += CHORDS.length * 4 * BEAT;
    }
  }
}

export function start() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  if (!audio) {
    audio = new AudioContext();
    output = audio.createGain();
    output.connect(audio.destination);
    noise = createNoise();
    loopStart = audio.currentTime + 0.1;
  }
  audio.resume();
  if (!timer) timer = setInterval(scheduleNotes, 100);
}

export function pause() {
  clearInterval(timer);
  timer = null;
  if (audio) audio.suspend();
}

/** Fades the music out while a video with its own sound is playing. */
export function setQuiet(isQuiet) {
  if (output) output.gain.setTargetAtTime(isQuiet ? 0 : 1, audio.currentTime, 0.25);
}
