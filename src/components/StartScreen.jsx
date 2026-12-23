import { useEffect } from 'react';
import { checkSpeed } from '../lib/liteMode.js';
import * as music from '../lib/music.js';
import Balloons from './Balloons.jsx';
import Cake from './Cake.jsx';
import Garland from './Garland.jsx';
import Parol from './Parol.jsx';
import Presents from './Presents.jsx';
import Sky from './Sky.jsx';
import Tree from './Tree.jsx';
import Kitten from './Kitten.jsx';

export default function StartScreen({ content, loadMedia, onPlay }) {
  useEffect(checkSpeed, []);

  // Get the song and the first picture ready before she taps Play.
  useEffect(() => {
    loadMedia(content.song)
      .then(music.setSong)
      .catch(() => {});
    const [first] = content.slides;
    loadMedia(first.video || first.photo).catch(() => {});
  }, [content, loadMedia]);

  return (
    <main className="screen green">
      <Sky hasStars hasHill />
      <Garland />
      <Parol side="left" />
      <Parol side="right" />
      <div className="center">
        <h1>Happy Birthday{content.name && `, ${content.name}`}!</h1>
        <p className="greeting">and Merry Christmas!</p>
        <div className="party">
          <Tree size="big" />
          <Presents />
          <Kitten size="big" />
          <div className="cake-spot">
            <Balloons />
            <Cake />
          </div>
        </div>
        <p>{content.intro}</p>
        <button className="wide" type="button" onClick={onPlay}>
          Play
        </button>
      </div>
    </main>
  );
}
