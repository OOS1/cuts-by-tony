/* ==========================================================
   CUTS BY TONY — gallery.js
   Filter chips + lightbox (keyboard, swipe, click).
   ========================================================== */

(function () {
  const tiles = Array.from(document.querySelectorAll('[data-gallery] .gallery-tile'));
  const chips = Array.from(document.querySelectorAll('.filter-chip'));
  const empty = document.querySelector('[data-empty]');
  const counter = document.querySelector('[data-count]');

  // Lightbox elements
  const lb = document.querySelector('[data-lightbox]');
  const lbImg = lb.querySelector('[data-lightbox-img]');
  const lbCounter = lb.querySelector('[data-lightbox-counter]');
  const lbClose = lb.querySelector('[data-lightbox-close]');
  const lbPrev = lb.querySelector('[data-lightbox-prev]');
  const lbNext = lb.querySelector('[data-lightbox-next]');

  let visible = tiles.slice();   // currently visible tiles after filter
  let currentIndex = 0;          // index in `visible`

  // --- Filter ---
  function applyFilter(filter) {
    visible = filter === 'all'
      ? tiles.slice()
      : tiles.filter(t => t.dataset.cat === filter);

    tiles.forEach(t => {
      const show = filter === 'all' || t.dataset.cat === filter;
      t.classList.toggle('is-hidden', !show);
    });

    if (empty) empty.classList.toggle('hidden', visible.length > 0);
    if (counter) {
      counter.textContent = visible.length === 1
        ? '1 cut'
        : visible.length + ' cuts';
    }
  }

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      applyFilter(chip.dataset.filter);
    });
  });

  // --- Lightbox ---
  function openLightbox(idx) {
    currentIndex = idx;
    showImage();
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function showImage() {
    const tile = visible[currentIndex];
    if (!tile) return;
    lbImg.src = tile.dataset.full;
    lbImg.alt = tile.dataset.alt || '';
    lbCounter.textContent = (currentIndex + 1) + ' / ' + visible.length;
  }

  function next() {
    currentIndex = (currentIndex + 1) % visible.length;
    showImage();
  }

  function prev() {
    currentIndex = (currentIndex - 1 + visible.length) % visible.length;
    showImage();
  }

  // Tile click → open
  tiles.forEach(tile => {
    tile.addEventListener('click', () => {
      const idx = visible.indexOf(tile);
      if (idx >= 0) openLightbox(idx);
    });
  });

  // Lightbox controls
  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', e => { e.stopPropagation(); prev(); });
  lbNext.addEventListener('click', e => { e.stopPropagation(); next(); });

  // Click backdrop (not image/buttons) to close
  lb.addEventListener('click', e => {
    if (e.target === lb) closeLightbox();
  });

  // Keyboard: ESC, arrows
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });

  // Touch swipe
  let touchStartX = 0;
  let touchEndX = 0;
  lb.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  lb.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    const delta = touchEndX - touchStartX;
    if (Math.abs(delta) > 50) {
      if (delta < 0) next();
      else prev();
    }
  }, { passive: true });
})();
