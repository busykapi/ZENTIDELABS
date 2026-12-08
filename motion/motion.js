const scene = document.querySelector('.motion-scene');
const toggle = document.querySelector('.motion-toggle');
const video = scene instanceof HTMLVideoElement ? scene : null;
let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;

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

toggle.hidden = false;
updatePlayback();
