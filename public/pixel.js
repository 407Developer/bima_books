(function () {
  const pixelId = (window.BIMA_CONFIG || {}).metaPixelId;
  if (!pixelId) return;

  const fbq = function () {
    if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments);
    else fbq.queue.push(arguments);
  };
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  fbq.queue = [];
  window.fbq = window._fbq = fbq;

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.append(script);

  fbq('init', pixelId);
  fbq('track', 'PageView');

  const total = (items) => Object.values(items).reduce((sum, qty) => sum + qty, 0);
  let count = window.BimaCart.count();
  window.addEventListener('bima:cart', (event) => {
    const next = total(event.detail.items);
    if (next > count) fbq('track', 'AddToCart');
    count = next;
  });
  window.addEventListener('storage', () => {
    count = window.BimaCart.count();
  });

  document.addEventListener('click', (event) => {
    if (event.target.closest('a[href^="https://wa.me/"], a[href^="https://api.whatsapp.com/"]')) fbq('track', 'Contact');
  });
})();
