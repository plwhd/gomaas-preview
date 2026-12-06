// Count Shanghai calendar days from the date in the footer.
(() => {
  const node = document.querySelector('[data-site-age]');
  const date = node?.querySelector('time');
  if (!date) return;

  const day = 86_400_000;
  const offset = 8 * 3_600_000;
  const start = Date.parse(date.dateTime + 'T00:00:00+08:00');
  if (!Number.isFinite(start)) return;
  const startDay = Math.floor((start + offset) / day);
  node.title = '始于 ' + date.textContent;

  let timer;
  function update() {
    const shanghaiTime = Date.now() + offset;
    const days = Math.max(0, Math.floor(shanghaiTime / day) - startDay);
    node.textContent = '本站已建立 ' + days + ' 天';
    clearTimeout(timer);
    timer = setTimeout(update, day - (shanghaiTime % day) + 250);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) update();
  });
  window.addEventListener('pageshow', update);
  update();
})();
