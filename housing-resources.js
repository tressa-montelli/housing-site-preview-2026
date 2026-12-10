(() => {
  const frame = document.querySelector('[data-housing-film]');
  const button = frame.querySelector('button');

  function loadPlayer(userInitiated) {
    const player = document.createElement('iframe');
    const source = new URL('https://www.youtube-nocookie.com/embed/r1uZlnxE7xQ');
    source.searchParams.set('autoplay', '1');
    source.searchParams.set('mute', userInitiated ? '0' : '1');
    source.searchParams.set('playsinline', '1');
    source.searchParams.set('cc_load_policy', '1');
    source.searchParams.set('cc_lang_pref', 'en');
    player.src = source.href;
    player.title = 'Housing Our Neighbors: Creating Affordable Housing in Rural Connecticut';
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.allowFullscreen = true;
    frame.replaceChildren(player);
    if (userInitiated) player.focus();
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    button.hidden = false;
    button.addEventListener('click', () => loadPlayer(true), { once: true });
  } else {
    loadPlayer(false);
  }
})();
