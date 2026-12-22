(() => {
  const { pathname, search, hash } = window.location;
  if (pathname !== '/' && pathname !== '/en/') return;

  const preferenceKey = 'takosware-language';
  const params = new URLSearchParams(search);
  const requestedLanguage = params.get('lang');

  if (requestedLanguage === 'tr' || requestedLanguage === 'en') {
    try {
      localStorage.setItem(preferenceKey, requestedLanguage);
      params.delete('lang');
      const query = params.size ? `?${params.toString()}` : '';
      history.replaceState(null, '', pathname + query + hash);
    } catch {
      // An explicit language link still works when browser storage is disabled.
    }
    return;
  }

  if (pathname !== '/') return;

  let preference;
  try {
    preference = localStorage.getItem(preferenceKey);
  } catch {
    // Fall back to the browser language when storage is unavailable.
  }

  const browserLanguage = (navigator.language || '').toLowerCase().split('-')[0];
  if (preference === 'en' || (preference !== 'tr' && browserLanguage && browserLanguage !== 'tr')) {
    window.location.replace('/en/' + search + hash);
  }
})();
