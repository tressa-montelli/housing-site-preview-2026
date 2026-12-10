(() => {
  const gallery = document.querySelector('[data-silver-lake-gallery]');
  const nextButton = gallery.querySelector('.silver-lake-gallery-next');
  const image = nextButton.querySelector('img');
  const caption = gallery.querySelector('figcaption');
  const captionLabel = gallery.querySelector('.silver-lake-caption-label');
  const captionText = gallery.querySelector('.silver-lake-caption-text');
  const thumbnails = gallery.querySelector('.silver-lake-gallery-thumbnails');
  const slides = [...thumbnails.querySelectorAll('button')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let selected = slides.find((slide) => slide.hasAttribute('aria-current'));
  let inView = false;
  let hovered = false;
  let keyboardFocus = false;
  let timer;

  function selectSlide(slide) {
    if (slide === selected) return;
    selected.removeAttribute('aria-current');
    slide.setAttribute('aria-current', 'true');
    selected = slide;
    image.alt = slide.dataset.alt;
    image.src = slide.dataset.src;
    captionLabel.textContent = slide.dataset.captionLabel || '';
    captionLabel.hidden = !slide.dataset.captionLabel;
    captionText.textContent = slide.dataset.caption;
  }

  function advanceSlide() {
    const next = (slides.indexOf(selected) + 1) % slides.length;
    selectSlide(slides[next]);
  }

  function updatePlayback() {
    clearInterval(timer);
    const running = !reducedMotion.matches && inView && !hovered && !keyboardFocus && !document.hidden;
    caption.setAttribute('aria-live', running ? 'off' : 'polite');
    if (running) timer = setInterval(advanceSlide, 3000);
  }

  nextButton.addEventListener('click', () => {
    advanceSlide();
    updatePlayback();
  });

  thumbnails.addEventListener('click', (event) => {
    const thumbnail = event.target.closest('button');
    if (!thumbnail) return;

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
  gallery.addEventListener('focusin', (event) => {
    keyboardFocus = event.target.matches(':focus-visible');
    updatePlayback();
  });
  gallery.addEventListener('focusout', (event) => {
    if (gallery.contains(event.relatedTarget)) return;
    keyboardFocus = false;
    updatePlayback();
  });
  document.addEventListener('visibilitychange', updatePlayback);
  reducedMotion.addEventListener('change', updatePlayback);

  const visibility = new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= 0.25;
    updatePlayback();
  }, { threshold: 0.25 });
  visibility.observe(nextButton);
})();
