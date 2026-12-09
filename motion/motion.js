const scene = document.querySelector('.motion-scene');
const toggle = document.querySelector('.motion-toggle');
const video = scene instanceof HTMLVideoElement ? scene : null;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let playing = !reducedMotion.matches;
let userPaused = false;

function showState() {
  toggle.setAttribute('aria-label', playing ? '배경 움직임 일시정지' : '배경 움직임 재생');
  const playbackIcon = toggle.querySelector('span');
  if (playbackIcon.classList.contains('hero-playback-icon')) {
    toggle.dataset.playing = String(playing);
  } else {
    playbackIcon.textContent = playing ? 'Ⅱ' : '▶';
  }
}

function updatePlayback() {
  if (video) {
    if (playing) {
      video.defaultMuted = true;
      video.muted = true;
      video.playsInline = true;
      video.play().catch(error => {
        if (error.name === 'AbortError') return;
        playing = false;
        showState();
      });
    } else {
      video.pause();
    }
  } else {
    scene.classList.toggle('is-paused', !playing);
  }
  showState();
}

toggle.addEventListener('click', () => {
  playing = !playing;
  userPaused = !playing;
  scene.classList.add('user-play');
  updatePlayback();
});
const portraitSource = video?.querySelector('source[media]');
if (portraitSource) {
  const portrait = matchMedia(portraitSource.media);
  const landscapeSource = video.querySelector('source:not([media])');
  const landscapePoster = video.poster;
  const compactViewport = matchMedia('(max-width: 1024px)');

  function selectSource() {
    const source = portrait.matches ? portraitSource : landscapeSource;
    const compactPoster = compactViewport.matches && video.dataset.compactLandscapePoster;
    video.poster = source.dataset.poster || compactPoster || landscapePoster;
    if (video.currentSrc === source.src) return;

    const position = video.currentTime;
    if (position > 0) {
      video.addEventListener('loadedmetadata', () => {
        if (video.currentSrc === source.src) {
          video.currentTime = Math.min(position, Math.max(0, video.duration - .05));
        }
      }, { once: true });
    }
    video.src = source.src;
  }

  selectSource();
  if (video.dataset.compactLandscapePoster) compactViewport.addEventListener('change', selectSource);
  portrait.addEventListener('change', () => {
    selectSource();
    updatePlayback();
  });
}

if (video) {
  let restoreTimer;
  const canAutoplay = () =>
    !userPaused && !reducedMotion.matches && document.visibilityState !== 'hidden';

  function retryAutoplay() {
    if (!canAutoplay() || (!video.paused && !video.ended)) return;
    playing = true;
    updatePlayback();
  }

  function restorePlayback() {
    if (!canAutoplay()) return;
    // A cached page can report that playback is active while its media is suspended.
    // Restart the playback session after the browser finishes restoring the page.
    video.pause();
    playing = true;
    updatePlayback();
  }

  video.addEventListener('canplay', retryAutoplay);
  window.addEventListener('pageshow', event => {
    clearTimeout(restoreTimer);
    restoreTimer = setTimeout(event.persisted ? restorePlayback : retryAutoplay, 0);
  });
  window.addEventListener('pagehide', () => clearTimeout(restoreTimer));
  document.addEventListener('visibilitychange', retryAutoplay);
}

toggle.hidden = false;
updatePlayback();
