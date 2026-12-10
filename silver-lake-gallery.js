(() => {
  const gallery = document.querySelector('[data-silver-lake-gallery]');
  const fullImageLink = gallery.querySelector('.silver-lake-gallery-full');
  const image = fullImageLink.querySelector('img');
  const caption = gallery.querySelector('figcaption');
  const captionLabel = gallery.querySelector('.silver-lake-caption-label');
  const captionText = gallery.querySelector('.silver-lake-caption-text');
  const thumbnails = gallery.querySelector('.silver-lake-gallery-thumbnails');
  const slides = [...thumbnails.querySelectorAll('a')];
  const playback = gallery.querySelector('.silver-lake-gallery-playback');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let selected = slides.find((slide) => slide.hasAttribute('aria-current'));
  let playing = !reducedMotion.matches;
  let inView = false;
  let hovered = false;
  let timer;

  function selectSlide(slide) {
    if (slide === selected) return;
    selected.removeAttribute('aria-current');
    slide.setAttribute('aria-current', 'true');
    selected = slide;
    fullImageLink.href = slide.href;
    image.alt = slide.dataset.alt;
    image.src = slide.href;
    captionLabel.textContent = slide.dataset.captionLabel || '';
    captionLabel.hidden = !slide.dataset.captionLabel;
    captionText.textContent = slide.dataset.caption;
  }

  function updatePlayback() {
    clearInterval(timer);
    playback.textContent = playing ? 'Pause slideshow' : 'Play slideshow';

    const running = playing && inView && !hovered && !document.hidden;
    caption.setAttribute('aria-live', running ? 'off' : 'polite');
    if (running) {
      timer = setInterval(() => {
        const next = (slides.indexOf(selected) + 1) % slides.length;
        selectSlide(slides[next]);
      }, 3000);
    }
  }

  thumbnails.addEventListener('click', (event) => {
    const thumbnail = event.target.closest('a');
    if (!thumbnail || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    selectSlide(thumbnail);
    updatePlayback();
  });

  function updateHover(event) {
    if (event.pointerType !== 'mouse') return;
    hovered = event.type === 'pointerenter';
    updatePlayback();
  }

  gallery.addEventListener('pointerenter', updateHover);
  gallery.addEventListener('pointerleave', updateHover);

  playback.addEventListener('click', () => {
    playing = !playing;
    updatePlayback();
  });
  document.addEventListener('visibilitychange', updatePlayback);
  reducedMotion.addEventListener('change', (event) => {
    if (!event.matches) return;
    playing = false;
    updatePlayback();
  });

  const visibility = new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= 0.25;
    updatePlayback();
  }, { threshold: 0.25 });
  visibility.observe(fullImageLink);
  playback.hidden = false;
  updatePlayback();
})();
