import { useCallback, useEffect, useState } from 'react';
import EndScreen from './components/EndScreen.jsx';
import FinaleScreen from './components/FinaleScreen.jsx';
import LockScreen from './components/LockScreen.jsx';
import Scene from './components/Scene.jsx';
import Slideshow from './components/Slideshow.jsx';
import StartScreen from './components/StartScreen.jsx';
import TalkScreen from './components/TalkScreen.jsx';
import * as music from './lib/music.js';
import { prepareVideo } from './lib/video.js';
import { prepareVoice } from './lib/voice.js';

/** The story starts at sunset and ends on Christmas morning. */
function getTime(screen, progress) {
  if (screen === 'letter' || screen === 'end') return 'morning';
  if (screen === 'finale') return 'night';
  if (screen === 'show' && progress > 0.66) return 'night';
  if (screen === 'show' && progress > 0.3) return 'evening';
  return 'dusk';
}

export default function App() {
  const [show, setShow] = useState(null); // { content, loadMedia }
  const [screen, setScreen] = useState('start');
  const [progress, setProgress] = useState(0); // how much of the slideshow is over

  // On this PC the private files open directly. The published copy leaves
  // this part out and uses the password lock instead.
  useEffect(() => {
    if (import.meta.env.DEV) {
      import('../private/content.js').then((module) =>
        setShow({ content: module.default, loadMedia: async (path) => '/' + path })
      );
    }
  }, []);

  const play = useCallback(() => {
    // Phones only allow sound that starts from a tap, so everything starts here.
    music.restart();
    prepareVideo();
    prepareVoice();
    setProgress(0);
    setScreen('show');
  }, []);
  const openFinale = useCallback(() => setScreen('finale'), []);
  const openLetter = useCallback(() => setScreen('letter'), []);
  const openEnd = useCallback(() => setScreen('end'), []);

  function renderScreen() {
    if (!show) return import.meta.env.DEV ? null : <LockScreen onOpen={setShow} />;
    switch (screen) {
      case 'show':
        return <Slideshow {...show} onProgress={setProgress} onEnd={openFinale} />;
      case 'finale':
        return <FinaleScreen {...show} onEnd={openLetter} />;
      case 'letter':
        return <TalkScreen {...show} onEnd={openEnd} />;
      case 'end':
        return <EndScreen content={show.content} onReplay={play} />;
      default:
        return <StartScreen {...show} onPlay={play} />;
    }
  }

  return (
    <>
      <Scene time={getTime(screen, progress)} hasMoon={Boolean(show)} />
      {renderScreen()}
    </>
  );
}
