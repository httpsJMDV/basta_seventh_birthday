import { useEffect } from 'react';
import Cake from './Cake.jsx';
import Garland from './Garland.jsx';
import Parol from './Parol.jsx';
import Kitten from './Kitten.jsx';

export default function StartScreen({ content, loadMedia, onPlay }) {
  // Get the first picture ready while she looks at Kitten.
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
          <Kitten size="big" />
          <Cake />
        </div>
        <p>{content.intro}</p>
        <button className="wide" type="button" onClick={onPlay}>
          Play
        </button>
      </div>
    </main>
  );
}
