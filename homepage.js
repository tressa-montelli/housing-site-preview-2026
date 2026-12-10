(() => {
  const news = document.querySelector('[data-home-news]');
  const menu = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#primary-nav');

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true'
        && (menu === document.activeElement || navigation.contains(document.activeElement))) {
      menu.click();
      menu.focus();
    }
  });

  if (typeof newsEntries === 'undefined' || !newsEntries.length) return;

  const categories = { newsletters: 'Newsletters', press: 'Press Releases' };
  const updates = [...newsEntries].sort((a, b) =>
    (b.date || b.sortPeriod || '').localeCompare(a.date || a.sortPeriod || ''));
  const featured = updates.find((entry) => entry.image) || updates[0];

  function element(tag, text = '', className = '') {
    const node = document.createElement(tag);
    node.textContent = text;
    node.className = className;
    return node;
  }

  function metadata(entry) {
    const meta = element('p', categories[entry.category] || entry.publication, 'home-news-meta');
    if (entry.issue) {
      meta.append(' · ', entry.issue);
    } else if (entry.date) {
      const fullDate = entry.date.length === 10;
      const date = new Date(fullDate ? entry.date : entry.date + '-01');
      const format = new Intl.DateTimeFormat('en-US', {
        year: 'numeric', month: 'long', day: fullDate ? 'numeric' : undefined, timeZone: 'UTC'
      });
      const time = element('time', format.format(date));
      time.dateTime = entry.date;
      meta.append(' · ', time);
    }
    return meta;
  }

  const feature = element('article', '', 'home-news-feature');
  if (featured.image) {
    const optimizedPhoto = featured.image.src === 'assets/photos/projects/silver-lake-foundation.jpeg';
    const photo = element('img');
    photo.src = optimizedPhoto ? 'assets/homepage/silver-lake-foundation.webp' : featured.image.src;
    photo.alt = featured.image.alt;
    photo.loading = 'lazy';
    photo.decoding = 'async';
    if (optimizedPhoto) {
      photo.width = 1160;
      photo.height = 636;
    }
    const figure = element('figure');
    figure.append(photo);
    if (featured.image.credit) figure.append(element('figcaption', featured.image.credit));
    feature.append(figure);
  }

  const labels = {
    newsletters: 'Read the newsletter (PDF)',
    press: 'Read the press release (PDF)',
    media: 'Read the article'
  };
  const read = element('a', featured.clipping ? 'View clipping (PDF)' : labels[featured.category], 'home-link');
  read.href = featured.url;
  feature.append(metadata(featured), element('h3', featured.title), element('p', featured.description), read);

  const recent = element('ul', '', 'home-news-list');
  for (const entry of updates.filter((entry) => entry !== featured).slice(0, 3)) {
    const item = element('li');
    const title = element('h3');
    const link = element('a', entry.title);
    link.href = entry.url;
    title.append(link);
    item.append(metadata(entry), title, element('p', entry.description));
    recent.append(item);
  }

  news.append(feature, recent);
  news.hidden = false;
})();
