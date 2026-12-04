(() => {
  const button = document.querySelector('[data-article-share]');
  if (!button) return;
  const status = document.querySelector('[data-share-status]');
  const fallback = document.querySelector('[data-share-fallback]');
  const field = document.querySelector('[data-share-fallback-url]');
  const icon = button.querySelector('[data-share-icon]');
  const copiedIcon = button.querySelector('[data-share-copied-icon]');
  const url = button.dataset.shareUrl;
  let pending = false, copied = false, failed = false, timer;
  function sync() {
    const text = copied ? '链接已复制' : '复制文章链接';
    button.title = text;
    button.setAttribute('aria-label', text);
    icon.toggleAttribute('hidden', copied);
    copiedIcon.toggleAttribute('hidden', !copied);
    status.textContent = failed
      ? '未能复制，请复制下方地址或使用浏览器地址栏。'
      : copied ? '文章链接已复制。' : '';
    status.classList.toggle('is-quiet', !failed);
  }
  button.hidden = false;
  button.addEventListener('click', async () => {
    if (pending) return;
    pending = true; copied = false; failed = false;
    clearTimeout(timer);
    fallback.hidden = true;
    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
    sync();
    try {
      if (!navigator.clipboard?.writeText) throw Error('Clipboard unavailable');
      await navigator.clipboard.writeText(url);
      copied = true;
      sync();
      timer = setTimeout(() => { copied = false; sync(); }, 2400);
    } catch {
      failed = true;
      fallback.hidden = false;
      sync();
      field.focus();
      field.select();
    } finally {
      pending = false;
      button.disabled = false;
      button.removeAttribute('aria-busy');
    }
  });
  sync();
})();
