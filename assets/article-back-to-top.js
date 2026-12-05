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

  button.innerHTML = `
    <svg class="article-back-to-top-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
         stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M8.25 14.35V5a1.5 1.5 0 0 1 3 0v4.75h4.25a3.5 3.5 0 0 1 3.5 3.5v2
               a5.5 5.5 0 0 1-5.5 5.5h-1a5.5 5.5 0 0 1-4.22-1.97l-3.2-3.84
               a1.4 1.4 0 0 1 2.15-1.8l1.02 1.21Z M14 9.75v3 M16.5 10v2.75"/>
    </svg>`;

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
