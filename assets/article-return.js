// Keep direct visits on the ordinary collection link.
(() => {
  const link = document.querySelector('a.article-return');
  if (!link || !document.referrer) return;
  const source = new URL(document.referrer);
  if (source.origin !== location.origin || source.pathname !== link.pathname) return;

  // A new tab has no list history. Link to the same filtered entry instead.
  if (source.pathname.endsWith('/articles.html')) {
    source.hash = 'entry-' + location.pathname.split('/').pop();
  }
  if (link.closest('.article-path') && source.searchParams.get('q')) {
    link.textContent = '搜索结果';
    link.setAttribute('aria-label', '返回搜索结果');
  }
  link.href = source.href;

  link.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const nav = window.navigation;
    if (!nav?.currentEntry) return;
    const entries = nav.entries();
    const current = nav.currentEntry.index;
    let index = current - 1;
    // Skip any section jumps inside the article, never another page.
    while (index >= 0 && entries[index].sameDocument) index--;
    if (index < 0 || !entries[index].url) return;
    const previous = new URL(entries[index].url);
    if (previous.origin !== source.origin || previous.pathname !== source.pathname || previous.search !== source.search) return;
    event.preventDefault();
    history.go(index - current);
  });
})();

// Build navigation from the published headings, outside the article text and download.
(() => {
  const body = document.querySelector('article .article-content');
  if (!body || body.querySelector('[data-toc], nav[aria-label*="目录"], .toc')) return;
  const headings = [...body.querySelectorAll('h2')];
  if (headings.length < 4 || body.textContent.replace(/\s/g, '').length < 2500) return;
  const linked = new Set([...body.querySelectorAll('a[href^="#"]')].map(a => a.hash.slice(1)));
  if (headings.filter(h => h.id && linked.has(h.id)).length >= 3) return;

  const contents = document.createElement('details');
  contents.className = 'article-toc';
  const summary = document.createElement('summary');
  summary.textContent = '文章目录';
  const list = document.createElement('ul');
  headings.forEach((heading, i) => {
    if (!heading.id) heading.id = 'chapter-' + (i + 1);
    const link = document.createElement('a');
    link.href = '#' + heading.id;
    link.textContent = heading.textContent.trim();
    const row = document.createElement('li');
    row.append(link);
    list.append(row);
  });
  contents.append(summary, list);
  body.before(contents);
})();
