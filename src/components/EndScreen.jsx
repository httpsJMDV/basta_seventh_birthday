import { useEffect } from 'react';
import * as music from '../lib/music.js';
import Confetti from './Confetti.jsx';
import Zuzu from './Zuzu.jsx';

export default function EndScreen({ content, onReplay }) {
  useEffect(() => {
    const handleVisibility = () => (document.hidden ? music.pause() : music.start());
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  return (
    <main className="screen yellow">
      <div className="center">
        <Zuzu size="medium" />
        <h2>Happy Birthday{content.name && `, ${content.name}`}!</h2>
        <div className="letter">
          {content.letter.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <p className="from">{content.from}</p>
        </div>
        <button className="wide" type="button" onClick={onReplay}>
          Watch again
        </button>
      </div>
      <Confetti />
    </main>
  );
}
