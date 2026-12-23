import { useEffect } from 'react';
import Cake from './Cake.jsx';
import Garland from './Garland.jsx';
import Parol from './Parol.jsx';
import Zuzu from './Zuzu.jsx';

export default function StartScreen({ content, loadMedia, onPlay }) {
  // Get the first picture ready while she looks at Zuzu.
  useEffect(() => {
    const [first] = content.slides;
    loadMedia(first.video || first.photo).catch(() => {});
  }, [content, loadMedia]);

  return (
    <main className="screen green">
      <Garland />
      <Parol side="left" />
      <Parol side="right" />
      <div className="center">
        <h1>Happy Birthday{content.name && `, ${content.name}`}!</h1>
        <p className="greeting">and Merry Christmas!</p>
        <div className="party">
          <Zuzu size="big" />
          <Cake />
        </div>
        <p>Zuzu made a show about you.</p>
        <button className="wide" type="button" onClick={onPlay}>
          Play
        </button>
      </div>
    </main>
  );
}
