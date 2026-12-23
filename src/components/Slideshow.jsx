import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import * as music from '../lib/music.js';
import useWakeLock from '../lib/useWakeLock.js';
import { playVideo, video } from '../lib/video.js';
import Confetti from './Confetti.jsx';
import Garland from './Garland.jsx';
import Kitten from './Kitten.jsx';
import PlayerBar from './PlayerBar.jsx';
import Sky from './Sky.jsx';

const COLORS = ['red', 'cream', 'green', 'pink', 'gold'];
const TRANSITIONS = ['glide', 'zoom', 'stack'];
const TRANSITION_TIME = 900;
const KITTEN_OFFSET = { x: 56, y: 82 }; // from the corner of the frame
const SIDE_MARGIN = 24; // the same as the player bar and the buttons
const FRAME_BORDER = 20; // both sides of the white card
const FIRST_PICTURE_TIME = 700;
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
    const finish = () => resolve({ address, shape: video.videoWidth / video.videoHeight });
    // Wait for the first picture, so the video never slides in as a black box.
    // Some phones only load it once the video plays, so do not wait too long.
    video.onloadeddata = finish;
    video.onloadedmetadata = () => setTimeout(finish, FIRST_PICTURE_TIME);
    video.onerror = reject;
    video.muted = false;
    video.controls = false;
    video.src = address;
    video.load();
  });
}

/** Measures the space for photos, again whenever the screen size changes. */
function useStageSize(stageRef) {
  const [stage, setStage] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    function measure() {
      const { clientWidth, clientHeight } = stageRef.current;
      setStage({ width: clientWidth, height: clientHeight });
    }
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [stageRef]);

  return stage;
}

/** The biggest picture of this shape that fits the stage. */
function fitPicture(stage, shape) {
  const maxWidth = stage.width - 2 * SIDE_MARGIN - FRAME_BORDER;
  const maxHeight = stage.height - 16 - FRAME_BORDER;
  const width = Math.max(Math.min(maxWidth, maxHeight * shape), 0);
  return { width: Math.floor(width), height: Math.floor(width / shape) };
}

function Frame({ frame, stage, direction }) {
  const { slide, address, shape, style, isLeaving } = frame;
  return (
    <div
      className={`slide ${direction} ${isLeaving ? `is-leaving leave-${style}` : `is-entering ${style}`}`}
    >
      <div className="frame">
        <div className="picture" style={fitPicture(stage, shape)}>
          {slide.video ? <VideoBox /> : <img className="media" src={address} alt="" />}
        </div>
      </div>
    </div>
  );
}

function Caption({ slide }) {
  return (
    <>
      <p className="caption-text">
        <span className="rise">{slide.text}</span>{' '}
        {slide.word && <strong className="rise rise-second">{slide.word}</strong>}
      </p>
      {slide.meaning && <p className="rise rise-third">{slide.meaning}</p>}
    </>
  );
}

function VideoBox() {
  const boxRef = useRef(null);
  useLayoutEffect(() => {
    boxRef.current.appendChild(video);
  }, []);
  return <div ref={boxRef} className="media" />;
}

export default function Slideshow({ content, loadMedia, onEnd }) {
  const { slides, photoSeconds } = content;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState('forward');
  // The slide on screen comes last. During a transition, the old one is first.
  const [frames, setFrames] = useState([]);
  const [isPaused, setIsPaused] = useState(false);
  const stageRef = useRef(null);
  const stage = useStageSize(stageRef);
  const shown = frames[frames.length - 1];

  useWakeLock();

  const goNext = useCallback(() => {
    setDirection('forward');
    if (index + 1 < slides.length) setIndex(index + 1);
    else onEnd();
  }, [index, slides, onEnd]);

  function goBack() {
    setDirection('backward');
    setIndex(Math.max(index - 1, 0));
  }

  // Load the slide, then get the next one ready.
  useEffect(() => {
    const slide = slides[index];
    const next = slides[index + 1];
    let isCurrent = true;
    let skipTimer;

    const style = TRANSITIONS[index % TRANSITIONS.length];

    function showFrame(frame) {
      setFrames((current) => {
        const last = current[current.length - 1];
        const hasOld = last && last.index !== index;
        return hasOld ? [{ ...last, style, isLeaving: true }, frame] : [frame];
      });
    }

    video.pause();
    music.setQuiet(false);
    loadMedia(slide.video || slide.photo)
      .then((address) => isCurrent && (slide.video ? loadVideo(address) : loadPhoto(address)))
      .then((media) => isCurrent && showFrame({ ...media, slide, index, style }))
      .catch(() => {
        if (isCurrent) skipTimer = setTimeout(goNext, 300);
      });
    if (next) loadMedia(next.video || next.photo).catch(() => {});

    return () => {
      isCurrent = false;
      clearTimeout(skipTimer);
    };
  }, [index, slides, loadMedia, goNext]);

  // Remove the old slide once its transition is over.
  useEffect(() => {
    if (frames.length < 2) return undefined;
    const timer = setTimeout(
      () => setFrames((current) => current.filter((frame) => !frame.isLeaving)),
      TRANSITION_TIME
    );
    return () => clearTimeout(timer);
  }, [frames]);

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

  const picture = fitPicture(stage, shown ? shown.shape : 3 / 4);
  const kittenX = picture.width / 2 + FRAME_BORDER / 2 - KITTEN_OFFSET.x - 10;
  const kittenY = picture.height / 2 + FRAME_BORDER / 2 - KITTEN_OFFSET.y - 10;

  return (
    <main className={`screen show ${color} ${isPaused ? 'is-paused' : ''}`}>
      <Sky />
      <Garland />

      <div ref={stageRef} className="stage">
        {frames.map((frame) => (
          <Frame key={frame.index} frame={frame} stage={stage} direction={direction} />
        ))}
        {shown && (
          <div
            className="kitten-spot"
            style={{ transform: `translate(${kittenX}px, ${kittenY}px)` }}
          >
            <Kitten size="small" hat={shown.index % 2 ? 'party' : 'santa'} />
          </div>
        )}
      </div>

      <div className="caption" aria-live="polite">
        {shown && <Caption key={shown.index} slide={shown.slide} />}
      </div>

      <PlayerBar
        progress={(index + 1) / slides.length}
        isPaused={isPaused}
        onBack={goBack}
        onToggle={() => setIsPaused(!isPaused)}
        onNext={goNext}
      />
      <Confetti />
    </main>
  );
}
