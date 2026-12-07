(() => {
  const frame = document.querySelector('[data-housing-film]');
  const button = frame.querySelector('button');

  button.addEventListener('click', () => {
    const player = document.createElement('iframe');
    player.src = 'https://www.youtube-nocookie.com/embed/r1uZlnxE7xQ';
    player.title = 'Housing Our Neighbors: Creating Affordable Housing in Rural Connecticut';
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    player.allow = 'encrypted-media; picture-in-picture; fullscreen';
    player.allowFullscreen = true;
    frame.replaceChildren(player);
    player.focus();
  }, { once: true });

  button.hidden = false;
})();
