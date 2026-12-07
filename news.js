(() => {
  const categories = { newsletters: 'Newsletters', press: 'Press Releases', media: 'In the News' };
  const latest = [...newsEntries].sort((a, b) =>
    (b.date || b.sortPeriod || '').localeCompare(a.date || a.sortPeriod || ''));
  const node = (tag, className, content) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (content) el.textContent = content;
    return el;
  };

  function metadata(entry, className) {
    const meta = node('p', className);
    const dateParts = entry.date?.split('-') || [];
    const label = entry.issue || (entry.date && new Intl.DateTimeFormat('en-US', {
      year: 'numeric', month: 'long', ...(dateParts.length === 3 ? { day: 'numeric' } : {}),
      timeZone: 'UTC'
    }).format(new Date(entry.date.length === 7 ? entry.date + '-01' : entry.date)));
    meta.append(entry.category === 'media' ? entry.publication : categories[entry.category]);
    if (label) {
      const date = node(entry.date ? 'time' : 'span', '', label);
      if (entry.date) date.dateTime = entry.date;
      meta.append(' · ', date);
    }
    return meta;
  }

  function readLink(entry) {
    const label = entry.clipping ? 'View clipping (PDF)' :
      entry.category === 'media' ? 'Read the article' :
      entry.category === 'press' ? 'Read the press release (PDF)' : 'Read the newsletter (PDF)';
    const link = node('a', 'text-link', label);
    link.href = entry.url;
    link.setAttribute('aria-label', label + ': ' + entry.title);
    return link;
  }

  function photograph(entry, className, eager = false) {
    const figure = node('figure', className);
    const img = node('img', '');
    img.src = entry.image.src;
    img.alt = entry.image.alt;
    img.loading = eager ? 'eager' : 'lazy';
    img.decoding = 'async';
    figure.append(img, node('figcaption', '', entry.image.credit));
    return figure;
  }

  const grid = document.querySelector('[data-latest-updates]');
  if (grid) {
    for (const entry of latest.slice(0, 3)) {
      const item = node('article', 'update-card');
      if (entry.image) item.append(photograph(entry, 'update-image update-image-photo news-card-photo'));
      item.append(metadata(entry, 'update-date'), node('h3', '', entry.title),
        node('p', '', entry.description), readLink(entry));
      grid.append(item);
    }
  }

  const list = document.querySelector('[data-news-archive]');
  if (!list) return;
  const featured = latest.find(entry => entry.featured) || latest[0];
  const feature = document.querySelector('[data-news-feature]');
  if (featured) {
    const copy = node('div', '');
    const h = node('h2', '', featured.title);
    h.id = 'featured-news-title';
    copy.append(metadata(featured, 'eyebrow'), h,
      node('p', '', featured.description), readLink(featured));
    if (featured.image) feature.append(photograph(featured, 'news-feature-photo', true));
    feature.append(copy);
    feature.hidden = false;
  }

  const filters = document.querySelector('[data-news-filters]');
  const status = document.querySelector('[data-news-status]');
  const rows = latest.map(entry => {
    const row = node('li', 'news-row');
    row.append(metadata(entry, 'news-meta'), node('h3', '', entry.title),
      node('p', '', entry.description), readLink(entry));
    list.append(row);
    return { row, category: entry.category };
  });
  filters.addEventListener('click', event => {
    const selected = event.target.closest('button[data-category]');
    if (!selected) return;
    const category = selected.dataset.category;
    for (const button of filters.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button === selected));
    }
    let count = 0;
    for (const item of rows) {
      item.row.hidden = category !== 'all' && category !== item.category;
      if (!item.row.hidden) count++;
    }
    status.textContent = count + (count === 1 ? ' update' : ' updates');
  });
  filters.hidden = false;
  status.textContent = rows.length + ' updates';
})();
