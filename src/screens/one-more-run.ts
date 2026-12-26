import { calm, type Screen } from './util';

// Twelve seconds of the game driving itself, on a loop. A still stands in until it plays, and if it can't
// (phones saving power won't start a video on their own).
export const screen: Screen = (host) => {
  const still = new Image();
  still.className = 'fill';
  still.src = '/screens/one-more-run.avif';
  host.append(still);
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  if (calm || connection?.saveData) return;

  const video = document.createElement('video');
  video.className = 'fill';
  video.muted = video.loop = video.playsInline = true;
  video.disablePictureInPicture = true;
  video.style.opacity = '0';
  video.addEventListener('playing', () => (video.style.opacity = '1'));
  video.src = '/screens/one-more-run.mp4';
  host.append(video);
  new IntersectionObserver((e) => {
    if (e.at(-1)!.isIntersecting) video.play().catch(() => {});
    else video.pause();
  }).observe(host);
};
