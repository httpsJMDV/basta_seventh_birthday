import { useEffect } from 'react';

/** Stops the phone from going dark during the show, where that is supported. */
export default function useWakeLock() {
  useEffect(() => {
    if (!navigator.wakeLock) return undefined;
    const request = navigator.wakeLock.request('screen').catch(() => null);
    return () => {
      request.then((lock) => lock && lock.release());
    };
  }, []);
}
