(() => {
  const notice = document.getElementById('cookie-notice');
  if (!notice) return;

  const storageKey = 'cc_cookie_notice_seen';
  let dismissed = false;

  function updateNotice() {
    try {
      dismissed ||= sessionStorage.getItem(storageKey) === '1';
    } catch {
      // The notice can still be dismissed when browser storage is disabled.
    }
    notice.classList.toggle('show', !dismissed);
  }

  notice.querySelector('button').addEventListener('click', () => {
    dismissed = true;
    try {
      sessionStorage.setItem(storageKey, '1');
    } catch {
      // The notice stays dismissed on the current page.
    }
    updateNotice();
  });

  updateNotice();
  window.addEventListener('pageshow', updateNotice);
})();
