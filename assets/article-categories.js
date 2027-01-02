// Static article metadata drives filters; no network requests or content rewriting.
(() => {
  const group = document.querySelector('[data-article-categories]');
  if (!group) return;
  const buttons = [...group.querySelectorAll('[data-category]')];
  const topics = document.querySelector('[data-article-topics]');
  const summary = topics.querySelector('summary');
  const topicButtons = [...topics.querySelectorAll('[data-topic]')];
  const list = document.getElementById('article-list');
  const status = document.querySelector('[data-category-status]');
  const search = document.querySelector('.article-search');
  const toggle = search.querySelector('[data-search-toggle]');
  const input = search.querySelector('input');
  const cancel = search.querySelector('[data-search-close]');
  const empty = document.querySelector('.articles-empty');
  const compact = text => text.normalize('NFKC').toLowerCase().replace(/\s+/g, '');
  const index = [...list.children].map(item => {
    const title = item.querySelector('h2 a');
    const excerpt = item.querySelector('p');
    const keywords = item.dataset.keywords?.split('·') || [];
    const fields = [title.textContent, excerpt?.textContent || '', ...keywords].map(compact);
    const issue = item.querySelector('[data-issue]');
    const entry = { item, title, excerpt, keywords, fields };
    if (issue) {
      const note = title.getAttribute('href').endsWith('-notes.html');
      const full = title.textContent;
      const [short, question] = full.replace(/^Visual Studio Code 的\s*/, '').split('：');
      entry.series = { issue, note, full, short, question, summary: excerpt.textContent };
    }
    return entry;
  });
  // Keep the full title and summary for All and search. Only the ZJ directory uses short titles.
  const series = index.filter(entry => entry.series).sort(({ series: a }, { series: b }) =>
    b.issue.dataset.issue - a.issue.dataset.issue || a.note - b.note);
  let inSeries = false;
  let lastQuery = '';
  const valid = new Set(buttons.map(button => button.dataset.category));
  const defaultCategory = 'all';
  const legacyCategories = new Map([
    ['life', 'all'],
    ['cloud', 'other'],
    ['design', 'other'],
    ['edge', 'other'],
    ['fashion', 'other'],
    ['photography', 'other'],
    ['practice', 'other'],
    ['reading', 'other'],
  ]);
  let current = defaultCategory;
  const normalize = value => valid.has(value) ? value : defaultCategory;
  function categoryFromURL(url) {
    const category = url.searchParams.get('category');
    if (category === 'vscode' && url.searchParams.get('topic') === 'ai') {
      url.searchParams.set('topic', 'interaction');
      try { history.replaceState(null, '', url); } catch { /* Optional URL state. */ }
    }
    const replacement = legacyCategories.get(category);
    if (!valid.has(category) && replacement) {
      url.searchParams.set('category', replacement);
      try { history.replaceState(null, '', url); } catch { /* Optional URL state. */ }
      return replacement;
    }
    return category;
  }
  function showSearch(open) {
    toggle.hidden = open;
    input.hidden = cancel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
  }
  // Map space-insensitive matches back to the original spelling and spacing.
  function highlight(element, terms) {
    const text = element.textContent;
    const offsets = [];
    let key = '';
    let offset = 0;
    for (const char of text) {
      const value = compact(char);
      for (let i = 0; i < value.length; i++) offsets.push(offset);
      key += value;
      offset += char.length;
    }
    const ranges = [];
    for (const term of terms) {
      for (let i = key.indexOf(term); i >= 0; i = key.indexOf(term, i + 1)) {
        const last = offsets[i + term.length - 1];
        ranges.push([offsets[i], last + (text.codePointAt(last) > 0xffff ? 2 : 1)]);
      }
    }
    if (!ranges.length) return;
    const fragment = document.createDocumentFragment();
    let cursor = 0;
    for (const [start, end] of ranges.sort((a, b) => a[0] - b[0])) {
      if (start < cursor) {
        if (end > cursor) fragment.lastChild.append(text.slice(cursor, end));
      } else {
        const mark = document.createElement('mark');
        mark.textContent = text.slice(start, end);
        fragment.append(text.slice(cursor, start), mark);
      }
      cursor = Math.max(cursor, end);
    }
    fragment.append(text.slice(cursor));
    element.replaceChildren(fragment);
  }

  function rankResults(terms) {
    const groups = [[], [], [], []]; // Title, summary, keyword, unmatched.
    for (const entry of index) {
      const { item, title, excerpt, keywords, fields } = entry;
      item.querySelector('.search-keywords')?.remove();
      if (title.querySelector('mark')) title.textContent = title.textContent;
      if (excerpt?.querySelector('mark')) excerpt.textContent = excerpt.textContent;

      // Each term must match. Show keywords only when the visible text is insufficient.
      const matches = terms.map(term => fields.findIndex(field => field.includes(term)));
      entry.matches = !matches.includes(-1);
      if (!entry.matches) {
        groups[3].push(item);
        continue;
      }
      const missing = terms.filter((term, i) => matches[i] >= 2);
      const rank = missing.length ? 2 : matches.includes(1) ? 1 : 0;
      groups[rank].push(item);
      if (!terms.length) continue;
      if (terms.some(term => fields[0].includes(term))) highlight(title, terms);
      if (excerpt && terms.some(term => fields[1].includes(term))) highlight(excerpt, terms);
      if (missing.length) {
        const words = keywords.filter((word, i) => missing.some(term => fields[i + 2].includes(term)));
        const note = document.createElement('p');
        note.className = 'search-keywords';
        const value = document.createElement('span');
        value.textContent = words.join(' · ');
        highlight(value, terms);
        note.append('关键词：', value);
        item.querySelector('article').append(note);
      }
    }
    list.replaceChildren(...groups.flat());
  }

  function filter(topic) {
    const query = input.value.trim();
    const directory = current === 'zj' && !query;
    if (query !== lastQuery || directory !== inSeries) {
      const terms = query.split(/\s+/).map(compact).filter(Boolean);
      if (directory !== inSeries) {
        for (const { title, excerpt, series: s } of series) {
          s.issue.hidden = !directory;
          if (!s.note && s.question) {
            title.textContent = directory ? s.short : s.full;
            excerpt.textContent = directory ? s.question : s.summary;
          }
        }
        inSeries = directory;
      }
      rankResults(terms);
      if (directory) list.prepend(...series.map(entry => entry.item));
      lastQuery = query;
    }
    const counts = new Map();
    const add = key => counts.set(key, (counts.get(key) || 0) + 1);
    let visible = 0;
    for (const { item, matches } of index) {
      const match = !query || matches;
      const { articleCategory, articleTopic } = item.dataset;
      if (match) {
        add('all');
        add(articleCategory);
        if (articleTopic) add(articleTopic);
      }
      item.hidden = !match || (current !== 'all' && articleCategory !== current)
        || (topic !== 'all' && articleTopic !== topic);
      if (!item.hidden) visible++;
    }
    for (const button of [...buttons, ...topicButtons]) {
      const key = button.dataset.topic === 'all' ? 'vscode' : button.dataset.topic || button.dataset.category;
      button.querySelector('.article-category-count').textContent = counts.get(key) || 0;
    }
    empty.hidden = visible !== 0;
    status.textContent = '显示 ' + visible + ' 项';
  }
  function apply(value, topic) {
    current = normalize(value);
    topics.hidden = current !== 'vscode';
    topics.open = false;
    const selected = topicButtons.find(button => !topics.hidden && button.dataset.topic === topic) || topicButtons[0];
    topic = selected.dataset.topic;
    summary.textContent = selected.firstElementChild.textContent;
    for (const button of topicButtons) button.setAttribute('aria-pressed', String(button === selected));
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.category === current));
    filter(topic);
  }
  function select(next, topic = 'all') {
    const url = new URL(location.href);
    // Keep the selected category explicit across reload and history navigation.
    url.searchParams.set('category', next);
    if (topic === 'all') url.searchParams.delete('topic');
    else url.searchParams.set('topic', topic);
    // Filtering remains usable if this browser restricts history updates.
    try { if (url.href !== location.href) history.pushState(null, '', url); } catch { /* Optional URL state. */ }
    apply(next, topic);
  }
  group.addEventListener('click', event => {
    const button = event.target.closest('[data-category]');
    if (button) select(button.dataset.category === current ? 'all' : button.dataset.category);
  });
  topics.addEventListener('click', event => {
    const button = event.target.closest('[data-topic]');
    if (!button) return;
    select('vscode', button.dataset.topic);
    summary.focus({ preventScroll: true });
  });
  function closeOutside(event) {
    if (topics.open && !topics.contains(event.target)) topics.open = false;
  }
  document.addEventListener('click', closeOutside);
  document.addEventListener('focusin', closeOutside);
  topics.addEventListener('keydown', event => {
    if (event.key === 'Escape' && topics.open) {
      topics.open = false;
      summary.focus();
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    topics.open = true;
    const index = topicButtons.indexOf(event.target);
    const step = event.key === 'ArrowDown' ? 1 : -1;
    const next = index < 0 ? topics.querySelector('[aria-pressed="true"]')
      : topicButtons[(index + step + topicButtons.length) % topicButtons.length];
    next.focus();
  });
  function searchChanged() {
    const url = new URL(location.href);
    const query = input.value.trim();
    if (query) url.searchParams.set('q', query);
    else url.searchParams.delete('q');
    try { history.replaceState(null, '', url); } catch { /* Keep local filtering usable. */ }
    filter(topics.querySelector('[aria-pressed="true"]').dataset.topic);
  }
  function closeSearch() {
    input.value = '';
    searchChanged();
    showSearch(false);
    toggle.focus();
  }
  toggle.addEventListener('click', () => {
    showSearch(true);
    input.focus();
  });
  cancel.addEventListener('click', closeSearch);
  input.addEventListener('input', event => {
    if (!event.isComposing) searchChanged();
  });
  input.addEventListener('compositionend', searchChanged);
  input.addEventListener('keydown', event => {
    if (event.isComposing) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeSearch();
    }
    if (event.key === 'Enter') input.blur();
  });
  function restore() {
    const url = new URL(location.href);
    const params = url.searchParams;
    input.value = params.get('q') || '';
    showSearch(Boolean(input.value));
    const category = categoryFromURL(url);
    apply(category, params.get('topic'));
  }
  window.addEventListener('popstate', restore);
  restore();
  group.hidden = search.hidden = false;
})();
