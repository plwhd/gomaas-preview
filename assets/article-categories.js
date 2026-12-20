// Static article metadata drives filters; no network requests or content rewriting.
(() => {
  const group = document.querySelector('[data-article-categories]');
  if (!group) return;
  const buttons = [...group.querySelectorAll('[data-category]')];
  const topics = document.querySelector('[data-article-topics]');
  const summary = topics.querySelector('summary');
  const topicButtons = [...topics.querySelectorAll('[data-topic]')];
  const items = [...document.querySelectorAll('[data-article-category]')];
  const status = document.querySelector('[data-category-status]');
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
  function categoryFromURL() {
    const url = new URL(location.href);
    const category = url.searchParams.get('category');
    const replacement = legacyCategories.get(category);
    if (!valid.has(category) && replacement) {
      url.searchParams.set('category', replacement);
      try { history.replaceState(null, '', url); } catch { /* Optional URL state. */ }
      return replacement;
    }
    return category;
  }
  function announce() {
    const count = items.filter(item => !item.hidden).length;
    status.textContent = '显示 ' + count + ' 项';
  }
  function apply(value, topic) {
    current = normalize(value);
    topics.hidden = current !== 'vscode';
    topics.open = false;
    const selected = topicButtons.find(button => !topics.hidden && button.dataset.topic === topic) || topicButtons[0];
    topic = selected.dataset.topic;
    summary.textContent = selected.firstElementChild.textContent;
    for (const button of topicButtons) button.setAttribute('aria-pressed', String(button === selected));
    for (const item of items) {
      item.hidden = (current !== 'all' && item.dataset.articleCategory !== current)
        || (topic !== 'all' && item.dataset.articleTopic !== topic);
    }
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.category === current));
    announce();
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
  function restore() {
    apply(categoryFromURL(), new URLSearchParams(location.search).get('topic'));
  }
  window.addEventListener('popstate', restore);
  restore();
  group.hidden = false;
})();
