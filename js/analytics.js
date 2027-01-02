/* ══════════════════════════════════════════════
   Scalixo Media — Google Tag Manager loader
   Edit ONLY this file to change analytics on every page.
══════════════════════════════════════════════ */
(function (w, d, id) {
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () { w.dataLayer.push(arguments); };

  // Required by GTM: starts the container so "All Pages" tags fire
  w.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });

  var s = d.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtm.js?id=' + id;
  d.head.appendChild(s);
})(window, document, 'GTM-5WR8R97R');