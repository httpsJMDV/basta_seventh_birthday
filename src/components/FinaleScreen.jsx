import { useCallback, useEffect, useRef, useState } from 'react';
import useElementSize from '../lib/useElementSize.js';
import useShowPause from '../lib/useShowPause.js';
import useWakeLock from '../lib/useWakeLock.js';
import Cake from './Cake.jsx';
import Fireworks from './Fireworks.jsx';
import Garland from './Garland.jsx';
import PhotoSeven from './PhotoSeven.jsx';
import PlayerBar from './PlayerBar.jsx';
import Sky from './Sky.jsx';

// The finale plays in this order. "time" is how long each part stays.
const PARTS = [
  { name: 'seven', time: 7500, title: 'Seven wonderful years', note: 'and every one is about you' },
  { name: 'wish', time: 6500, title: 'Make a wish!', note: 'Then tap the cake' },
  { name: 'blow', time: 2400, title: 'Make a wish!', note: 'Whoosh...' },
  { name: 'fireworks', time: 5600, title: 'Happy 7th Birthday!', note: 'May your wish come true' }
];

/** Her photos form a 7, the candles go out, and fireworks light the sky. */
export default function FinaleScreen({ content, loadMedia, onEnd }) {
  const [index, setIndex] = useState(0);
  const [picture, setPicture] = useState(null);
  const [isPaused, setIsPaused] = useShowPause();
  const stageRef = useRef(null);
  const stage = useElementSize(stageRef);
  const part = PARTS[index];
  const isWaiting = part.name === 'seven' && !picture;

  useWakeLock();

  const goNext = useCallback(() => {
    if (index + 1 < PARTS.length) setIndex(index + 1);
    else onEnd();
  }, [index, onEnd]);

  useEffect(() => {
    let isCurrent = true;
    loadMedia(content.mosaic)
      .then((address) => isCurrent && setPicture(address))
      .catch(() => isCurrent && setIndex((current) => Math.max(current, 1)));
    return () => {
      isCurrent = false;
    };
  }, [content, loadMedia]);

  useEffect(() => {
    if (isPaused || isWaiting) return undefined;
    const timer = setTimeout(goNext, part.time);
    return () => clearTimeout(timer);
  }, [part, isPaused, isWaiting, goNext]);

  const isBlownOut = part.name === 'blow' || part.name === 'fireworks';

  return (
    <main className={`screen show night finale ${isPaused ? 'is-paused' : ''}`}>
      <Sky hasStars />
      <Garland />
      <div ref={stageRef} className="stage">
        {part.name === 'seven' && picture && <PhotoSeven picture={picture} stage={stage} />}
        {part.name !== 'seven' && (
          <button
            type="button"
            className="cake-button"
            aria-label="Blow out the candles"
            disabled={part.name !== 'wish'}
            onClick={goNext}
          >
            <Cake isBlownOut={isBlownOut} />
          </button>
        )}
      </div>
      <div className="caption" aria-live="polite">
        <p key={part.title} className="caption-text rise">
          {part.title}
        </p>
        <p key={part.note} className="rise rise-second">
          {part.note}
        </p>
      </div>
      <PlayerBar
        progress={(index + 1) / PARTS.length}
        isPaused={isPaused}
        onBack={() => setIndex(0)}
        onToggle={() => setIsPaused(!isPaused)}
        onNext={goNext}
      />
      {part.name === 'fireworks' && <Fireworks />}
    </main>
  );
}
