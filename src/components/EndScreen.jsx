import { useEffect } from 'react';
import * as music from '../lib/music.js';
import Cake from './Cake.jsx';
import Confetti from './Confetti.jsx';
import Garland from './Garland.jsx';
import Kitten from './Kitten.jsx';
import Sky from './Sky.jsx';
import Tree from './Tree.jsx';

export default function EndScreen({ content, onReplay }) {
  useEffect(() => {
    const handleVisibility = () => (document.hidden ? music.pause() : music.start());
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  return (
    <main className="screen green">
      <Sky hasStars />
      <Garland />
      <div className="center">
        <div className="party">
          <Tree size="medium" />
          <Kitten size="medium" hat="party" />
          <Cake />
        </div>
        <h2>Happy Birthday{content.name && `, ${content.name}`}!</h2>
        <p className="greeting">and Merry Christmas!</p>
        <div className="letter card">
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
