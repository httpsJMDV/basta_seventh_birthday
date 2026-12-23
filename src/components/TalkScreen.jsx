import { useCallback, useEffect, useState } from 'react';
import * as music from '../lib/music.js';
import { findVoice, speak } from '../lib/speech.js';
import useWakeLock from '../lib/useWakeLock.js';
import Garland from './Garland.jsx';
import Kitten from './Kitten.jsx';
import PlayerBar from './PlayerBar.jsx';
import Sky from './Sky.jsx';

const PAUSE_BETWEEN_LINES = 700;

/** Time to read a line without a voice. */
const getReadingTime = (text) => 1800 + text.length * 75;

/** The kitten says the letter, one part at a time. */
export default function TalkScreen({ content, onEnd }) {
  const lines = [...content.letter, content.from];
  const [index, setIndex] = useState(0);
  const [voice, setVoice] = useState(undefined); // undefined until we have looked
  const [isTalking, setIsTalking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const line = lines[index];
  const isLast = index + 1 === lines.length;

  useWakeLock();

  useEffect(() => {
    let isCurrent = true;
    findVoice().then((found) => isCurrent && setVoice(found));
    return () => {
      isCurrent = false;
    };
  }, []);

  const goNext = useCallback(() => {
    if (isLast) onEnd();
    else setIndex((current) => current + 1);
  }, [isLast, onEnd]);

  // Say the line, wait a moment, then go to the next one.
  useEffect(() => {
    if (voice === undefined || isPaused) return undefined;
    let timer;
    const finish = () => {
      setIsTalking(false);
      timer = setTimeout(goNext, PAUSE_BETWEEN_LINES);
    };

    setIsTalking(true);
    let stop = () => {};
    if (voice) stop = speak(line, voice, finish);
    else timer = setTimeout(finish, getReadingTime(line));

    return () => {
      stop();
      clearTimeout(timer);
      setIsTalking(false);
    };
  }, [line, voice, isPaused, goNext]);

  // The song plays softly under the voice.
  useEffect(() => {
    music.setSoft(Boolean(voice));
    return () => music.setSoft(false);
  }, [voice]);

  useEffect(() => {
    if (isPaused) music.pause();
    else music.start();
  }, [isPaused]);

  useEffect(() => {
    const handleVisibility = () => document.hidden && setIsPaused(true);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  return (
    <main className={`screen show green ${isPaused ? 'is-paused' : ''}`}>
      <Sky hasStars />
      <Garland />
      <div className="talk">
        <div className="bubble" aria-live="polite">
          <p key={index} className="rise">
            {line}
          </p>
        </div>
        <Kitten size="talk" isTalking={isTalking} />
      </div>
      <PlayerBar
        progress={(index + 1) / lines.length}
        isPaused={isPaused}
        onBack={() => setIndex(Math.max(index - 1, 0))}
        onToggle={() => setIsPaused(!isPaused)}
        onNext={goNext}
      />
    </main>
  );
}
