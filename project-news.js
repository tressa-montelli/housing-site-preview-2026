(() => {
  const section = document.querySelector('[data-project-news]');
  const key = section.dataset.projectNews;
  const entries = newsEntries
    .filter(entry => entry.projects?.includes(key))
    .sort((a, b) => (b.date || b.sortPeriod).localeCompare(a.date || a.sortPeriod))
    .slice(0, 3);

  for (const entry of entries) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = entry.url;
    link.textContent = entry.title + (entry.url.endsWith('.pdf') ? ' (PDF)' : '');
    item.append(link);
    section.querySelector('ul').append(item);
  }
  section.hidden = entries.length === 0;
})();
