import { useEffect, useState } from 'react';
import EndScreen from './components/EndScreen.jsx';
import FinaleScreen from './components/FinaleScreen.jsx';
import LockScreen from './components/LockScreen.jsx';
import Slideshow from './components/Slideshow.jsx';
import StartScreen from './components/StartScreen.jsx';
import TalkScreen from './components/TalkScreen.jsx';
import * as music from './lib/music.js';
import { prepareVideo } from './lib/video.js';
import { prepareVoice } from './lib/voice.js';

export default function App() {
  const [show, setShow] = useState(null); // { content, loadMedia }
  const [screen, setScreen] = useState('start');

  // On this PC the private files open directly. The published copy leaves
  // this part out and uses the password lock instead.
  useEffect(() => {
    if (import.meta.env.DEV) {
      import('../private/content.js').then((module) =>
        setShow({ content: module.default, loadMedia: async (path) => '/' + path })
      );
    }
  }, []);

  function play() {
    // Phones only allow sound that starts from a tap, so everything starts here.
    music.restart();
    prepareVideo();
    prepareVoice();
    setScreen('show');
  }

  if (!show) return import.meta.env.DEV ? null : <LockScreen onOpen={setShow} />;

  if (screen === 'show') return <Slideshow {...show} onEnd={() => setScreen('finale')} />;
  if (screen === 'finale') {
    return <FinaleScreen {...show} onEnd={() => setScreen('letter')} />;
  }
  if (screen === 'letter') {
    return <TalkScreen {...show} onEnd={() => setScreen('end')} />;
  }
  if (screen === 'end') return <EndScreen content={show.content} onReplay={play} />;
  return <StartScreen {...show} onPlay={play} />;
}
