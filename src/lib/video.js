// One video element for the whole show. It is prepared during the first tap,
// because older phones only play sound on a video that was tapped once.
export const video = document.createElement('video');
video.setAttribute('playsinline', '');
video.setAttribute('aria-label', 'A birthday video');
video.preload = 'auto';

export function prepareVideo() {
  video.load();
}

/** Plays with sound, or silently if the phone does not allow sound. */
export function playVideo(onSilent) {
  const playing = video.play();
  if (!playing) return;
  playing.catch((error) => {
    if (error.name !== 'NotAllowedError') return;
    if (video.muted) {
      video.controls = true;
    } else {
      video.muted = true;
      onSilent();
      playVideo(onSilent);
    }
  });
}
