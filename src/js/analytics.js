// Google Analytics (GA4 property "safepdf.dev"). It counts page views, scrolls and clicks on links
// to other sites. File downloads, form interactions and site search are turned off in the stream
// settings, so file names never reach Google, and nothing here reads files. It runs only on
// safepdf.dev itself, so local builds and tests send nothing.

const GA_ID = 'G-3SHH3DTSS8';

if (location.hostname === 'safepdf.dev' && navigator.onLine) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js reads the arguments object itself, not an array.
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.append(script);
}
