import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import * as music from '../lib/music.js';
import useWakeLock from '../lib/useWakeLock.js';
import { playVideo, video } from '../lib/video.js';
import Confetti from './Confetti.jsx';
import Garland from './Garland.jsx';
import Kitten from './Kitten.jsx';
import Presents from './Presents.jsx';
import Sky from './Sky.jsx';
import Tree from './Tree.jsx';

const COLORS = ['red', 'cream', 'green', 'pink', 'gold'];
const FRAME_BORDER = 24; // both sides of the striped frame
const EXTRA_WORD_TIME = 1500; // big words stay a little longer

function loadPhoto(address) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve({ address, shape: image.naturalWidth / image.naturalHeight });
    image.onerror = reject;
    image.src = address;
  });
}

function loadVideo(address) {
  return new Promise((resolve, reject) => {
    video.onloadedmetadata = () =>
      resolve({ address, shape: video.videoWidth / video.videoHeight });
    video.onerror = reject;
    video.muted = false;
    video.controls = false;
    video.src = address;
    video.load();
  });
}

/** Makes the frame as big as the space allows. */
function useFrameSize(stageRef, shape) {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    function measure() {
      const { clientWidth, clientHeight } = stageRef.current;
      const width = Math.min(
        clientWidth - 40 - FRAME_BORDER,
        (clientHeight - 16 - FRAME_BORDER) * shape
      );
      setSize({ width: Math.floor(width), height: Math.floor(width / shape) });
    }
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [stageRef, shape]);

  return size;
}

function VideoBox() {
  const boxRef = useRef(null);
  useLayoutEffect(() => {
    boxRef.current.appendChild(video);
  }, []);
  return <div ref={boxRef} className="media" />;
}

function ControlButton({ label, icon, onClick }) {
  return (
    <button type="button" aria-label={label} onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={icon} />
      </svg>
    </button>
  );
}

export default function Slideshow({ content, loadMedia, onEnd }) {
  const { slides, photoSeconds } = content;
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(null); // the slide on screen, once it has loaded
  const [isPaused, setIsPaused] = useState(false);
  const stageRef = useRef(null);
  const size = useFrameSize(stageRef, shown ? shown.shape : 3 / 4);

  useWakeLock();

  const goNext = useCallback(() => {
    if (index + 1 < slides.length) setIndex(index + 1);
    else onEnd();
  }, [index, slides, onEnd]);

  // Load the slide, then get the next one ready.
  useEffect(() => {
    const slide = slides[index];
    const next = slides[index + 1];
    let isCurrent = true;
    let skipTimer;

    video.pause();
    music.setQuiet(false);
    loadMedia(slide.video || slide.photo)
      .then((address) => isCurrent && (slide.video ? loadVideo(address) : loadPhoto(address)))
      .then((media) => isCurrent && setShown({ ...media, slide, index }))
      .catch(() => {
        if (isCurrent) skipTimer = setTimeout(goNext, 300);
      });
    if (next) loadMedia(next.video || next.photo).catch(() => {});

    return () => {
      isCurrent = false;
      clearTimeout(skipTimer);
    };
  }, [index, slides, loadMedia, goNext]);

  // Run the slide on screen: a timer for photos, the video itself for videos.
  useEffect(() => {
    if (!shown || shown.index !== index || isPaused) return undefined;
    const { slide } = shown;

    if (slide.video) {
      video.onended = goNext;
      music.setQuiet(Boolean(slide.sound));
      playVideo(() => music.setQuiet(false));
      return () => {
        video.onended = null;
        video.pause();
      };
    }
    const time = photoSeconds * 1000 + (slide.word ? EXTRA_WORD_TIME : 0);
    const timer = setTimeout(goNext, time);
    return () => clearTimeout(timer);
  }, [shown, index, isPaused, photoSeconds, goNext]);

  useEffect(() => {
    if (isPaused) music.pause();
    else music.start();
  }, [isPaused]);

  // Leaving the page pauses the show, so the music does not keep playing.
  useEffect(() => {
    const handleVisibility = () => document.hidden && setIsPaused(true);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      video.pause();
      music.setQuiet(false);
    };
  }, []);

  const color = COLORS[(shown ? shown.index : 0) % COLORS.length];

  return (
    <main className={`screen show ${color} ${isPaused ? 'is-paused' : ''}`}>
      <Sky />
      <div className="progress">
        <div style={{ width: `${((index + 1) / slides.length) * 100}%` }} />
      </div>

      <Garland />

      <div ref={stageRef} className="stage">
        {shown && (
          <div key={shown.index} className="frame">
            <div className="picture" style={size}>
              {shown.slide.video ? (
                <VideoBox />
              ) : (
                <img className="media" src={shown.address} alt="" />
              )}
            </div>
            <Kitten size="small" hat={shown.index % 2 ? 'party' : 'santa'} />
          </div>
        )}
      </div>

      <div className="caption" aria-live="polite">
        {shown && (
          <>
            <p className="caption-text">
              {shown.slide.text} {shown.slide.word && <strong>{shown.slide.word}</strong>}
            </p>
            {shown.slide.meaning && <p>{shown.slide.meaning}</p>}
          </>
        )}
      </div>

      <div className="controls">
        <Tree size="small" />
        <ControlButton
          label="Back"
          icon="M18 4v16L8 12zM5 4h3v16H5z"
          onClick={() => setIndex(Math.max(index - 1, 0))}
        />
        <ControlButton
          label={isPaused ? 'Play' : 'Pause'}
          icon={isPaused ? 'M6 3v18l15-9z' : 'M5 4h5v16H5zM14 4h5v16h-5z'}
          onClick={() => setIsPaused(!isPaused)}
        />
        <ControlButton label="Next" icon="M6 4v16l10-8zM16 4h3v16h-3z" onClick={goNext} />
        <Presents />
      </div>
      <Confetti />
    </main>
  );
}
