// Çerezsiz ziyaret sayacı (Umami, sayac.takosware.com). Yalnızca canlı sitede çalışır.
(() => {
  if (window.location.hostname !== 'takosware.com') return;
  const script = document.createElement('script');
  script.src = 'https://sayac.takosware.com/s.js';
  script.async = true;
  script.dataset.websiteId = '78c08606-2e83-4982-b3ed-7aa681a77687';
  script.dataset.domains = 'takosware.com';
  script.dataset.doNotTrack = 'true';
  script.dataset.excludeHash = 'true';
  document.head.append(script);
})();
