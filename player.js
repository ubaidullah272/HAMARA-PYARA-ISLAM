function embedUrl(url) {
  try {
    const u = new URL(url);
    let id = '';
    if (u.hostname.includes('youtu.be')) {
      id = u.pathname.slice(1);
    } else if (u.pathname === '/watch') {
      id = u.searchParams.get('v') || '';
    } else if (['/live/', '/shorts/', '/embed/'].some(x => u.pathname.startsWith(x))) {
      id = u.pathname.split('/')[2] || '';
    }
    return id ? 'https://www.youtube.com/embed/' + id + '?autoplay=1&rel=0' : url;
  } catch (e) {
    return url;
  }
}

function playVideo(url, title) {
  const titleEl = document.getElementById('playerTitle');
  const frameEl = document.getElementById('frame');
  const playerEl = document.getElementById('player');

  if (titleEl) titleEl.textContent = title || 'Now Playing';
  if (frameEl) {
    frameEl.innerHTML =
      '<iframe src="' +
      embedUrl(url) +
      '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe><div class="watermark">HAMARA PYARA ISLAM</div>';
  }
  if (playerEl) {
    playerEl.classList.add('active');
    playerEl.scrollIntoView({ behavior: 'smooth' });
  }
}

function playSong(i) {
  if (typeof naats === 'undefined' || !naats[i]) return;
  const item = naats[i];
  if (!item.url) {
    alert('اس نعت کا لنک ابھی شامل نہیں کیا گیا۔');
    return;
  }
  playVideo(item.url, item.title);
}

function closePlayer() {
  const frameEl = document.getElementById('frame');
  const playerEl = document.getElementById('player');
  if (frameEl) frameEl.innerHTML = '';
  if (playerEl) playerEl.classList.remove('active');
}

function brightness(v) {
  const frameEl = document.getElementById('frame');
  if (frameEl) frameEl.style.filter = 'brightness(' + v + '%)';
}

function volume(v) {
  const volEl = document.getElementById('volumeValue');
  if (volEl) volEl.textContent = v + '%';
}

function fullscreen() {
  const f = document.getElementById('frame');
  if (f && f.requestFullscreen) f.requestFullscreen();
}
