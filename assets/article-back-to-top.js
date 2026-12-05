(() => {
  const article = document.querySelector('main.article-page');
  const heading = article?.querySelector('article[data-article-content] h1');
  if (!heading) return;

  const start = article.querySelector('.article-toolbar') || heading;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'article-back-to-top';
  button.hidden = true;
  button.setAttribute('aria-label', '回到文章顶部');

  const arrow = document.createElement('span');
  arrow.className = 'article-back-to-top-arrow';
  arrow.setAttribute('aria-hidden', 'true');
  button.append(arrow);

  heading.tabIndex = -1;
  document.body.classList.add('article-back-to-top-page');
  article.after(button);

  function updateVisibility() {
    const pastFirstScreen = heading.getBoundingClientRect().top <= -window.innerHeight;
    button.hidden = !pastFirstScreen && document.activeElement !== button;
  }

  window.addEventListener('scroll', updateVisibility, {passive: true});
  window.addEventListener('resize', updateVisibility);
  window.addEventListener('pageshow', updateVisibility);
  button.addEventListener('blur', updateVisibility);
  button.addEventListener('click', () => {
    heading.focus({preventScroll: true});
    start.scrollIntoView({behavior: 'instant', block: 'start'});
    updateVisibility();
  });

  updateVisibility();
})();
