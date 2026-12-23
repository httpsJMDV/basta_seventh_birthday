import { useEffect, useState } from 'react';
import * as music from './music.js';

/** Pausing for every part of the show. Leaving the page pauses it too. */
export default function useShowPause() {
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) music.pause();
    else music.start();
  }, [isPaused]);

  useEffect(() => {
    const handleVisibility = () => document.hidden && setIsPaused(true);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  return [isPaused, setIsPaused];
}
