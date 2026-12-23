import { useEffect } from 'react';
import Zuzu from './Zuzu.jsx';

export default function StartScreen({ content, loadMedia, onPlay }) {
  // Get the first picture ready while she looks at Zuzu.
  useEffect(() => {
    const [first] = content.slides;
    loadMedia(first.video || first.photo).catch(() => {});
  }, [content, loadMedia]);

  return (
    <main className="screen yellow">
      <div className="center">
        <h1>Happy Birthday{content.name && `, ${content.name}`}!</h1>
        <Zuzu size="big" />
        <p>Zuzu made a show about you.</p>
        <button className="wide" type="button" onClick={onPlay}>
          Play
        </button>
      </div>
    </main>
  );
}
