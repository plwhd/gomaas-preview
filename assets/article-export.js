(() => {
  const controls = document.querySelector('[data-article-export]');
  const article = document.querySelector('article[data-article-content]');
  if (!controls || !article) return;
  const download = controls.querySelector('[data-download-markdown]');

  function syncDownload() {
    const english = document.documentElement.lang === 'en';
    download.href = article.lang === 'en' && controls.dataset.exportEn
      ? controls.dataset.exportEn
      : controls.dataset.exportZh;
    download.download = (article.querySelector('h1')?.textContent.trim() || 'article') + '.md';
    download.title = english ? 'Download this article as a Markdown file (.md)' : '下载本文的 Markdown 文件（.md）';
    controls.setAttribute('aria-label', english ? 'Article actions' : '文章操作');
  }

  const observer = new MutationObserver(syncDownload);
  observer.observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  observer.observe(article, {attributes:true, attributeFilter:['lang']});
  syncDownload();
})();
