(() => {
  const media = window.FAMILY_MEDIA || { photos: [], music: [] };
  const path = (kind, file) => `media/${kind}/${encodeURIComponent(file).replaceAll('%2F', '/')}`;

  const gallery = document.getElementById('photo-gallery');
  if (gallery) {
    const photos = media.photos || [];
    document.getElementById('photo-empty').hidden = photos.length > 0;
    photos.forEach((photo) => {
      const src = path('photos', photo.file);
      const card = document.createElement('article');
      card.className = 'photo-card-item';

      const open = document.createElement('button');
      open.className = 'photo-open';
      open.type = 'button';
      open.setAttribute('aria-label', `View ${photo.title || photo.file}`);
      const img = document.createElement('img');
      img.src = src;
      img.alt = photo.title || photo.file;
      img.loading = 'lazy';
      img.onerror = () => card.remove();
      open.append(img);
      open.addEventListener('click', () => {
        const dialog = document.getElementById('photo-viewer');
        document.getElementById('viewer-image').src = src;
        document.getElementById('viewer-image').alt = photo.title || photo.file;
        document.getElementById('viewer-title').textContent = photo.title || photo.file;
        const download = document.getElementById('viewer-download');
        download.href = src;
        download.download = photo.file;
        dialog.showModal();
      });

      const caption = document.createElement('div');
      caption.className = 'photo-caption';
      const title = document.createElement('span');
      title.textContent = photo.title || photo.file;
      const link = document.createElement('a');
      link.href = src;
      link.download = photo.file;
      link.textContent = 'Download';
      caption.append(title, link);
      card.append(open, caption);
      gallery.append(card);
    });
  }

  const viewer = document.getElementById('photo-viewer');
  if (viewer) {
    viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', (event) => {
      if (event.target === viewer) viewer.close();
    });
  }

  const musicList = document.getElementById('music-list');
  if (musicList) {
    const tracks = media.music || [];
    document.getElementById('music-empty').hidden = tracks.length > 0;
    tracks.forEach((track, index) => {
      const src = path('music', track.file);
      const item = document.createElement('article');
      item.className = 'track';
      const number = document.createElement('span');
      number.className = 'track-number';
      number.textContent = String(index + 1).padStart(2, '0');
      const info = document.createElement('div');
      info.className = 'track-info';
      const title = document.createElement('h2');
      title.textContent = track.title || track.file;
      const artist = document.createElement('p');
      artist.textContent = track.artist || 'Family collection';
      info.append(title, artist);
      const audio = document.createElement('audio');
      audio.controls = true;
      audio.preload = 'none';
      audio.src = src;
      audio.onerror = () => { item.classList.add('track-unavailable'); };
      const download = document.createElement('a');
      download.className = 'download-link';
      download.href = src;
      download.download = track.file;
      download.textContent = 'Download';
      item.append(number, info, audio, download);
      musicList.append(item);
    });
  }
})();
