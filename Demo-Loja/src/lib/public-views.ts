import { useEffect } from 'react';

// Replace ONLY with the public GoatCounter code (same for every site). Never use an API token.
const code = 'SUBSTITUIR_CODIGO_GOATCOUNTER';
const origin = 'https://agonisingbasher.github.io';

const publicViews = new Set(['loja', 'produto', 'cupons', 'sobre-nos', 'trabalhe-conosco',
  'politica-de-privacidade', 'termos-de-uso', 'central-de-ajuda', 'trocas-e-devolucoes',
  'rastreamento', 'faq']);
const publicHash = /^#?(?:topo|catalogo|ofertas|recomendados|\/?(?:cupons|sobre-nos|trabalhe-conosco|politica-de-privacidade|termos-de-uso|central-de-ajuda|trocas-e-devolucoes|rastreamento|faq)\/?)?$/;
const safeQuery = () => !Array.from(new URLSearchParams(location.search).keys()).some(key => key !== 'lang');
const safeEntry = safeQuery() && !/[=?&]/.test(location.hash);
let previous = '';

function record(view: string) {
  if (!safeEntry || !safeQuery() || !publicHash.test(location.hash) ||
      !/^\/DemoLoja\/(index\.html)?$/.test(location.pathname) ||
      !publicViews.has(view) || view === previous) return;
  const path = '/techstore/' + view;
  if (!/^[a-z0-9][a-z0-9-]*$/.test(code) || location.origin !== origin ||
      window.top !== window || navigator.webdriver || navigator.doNotTrack === '1' ||
      ('globalPrivacyControl' in navigator && navigator.globalPrivacyControl) ||
      document.visibilityState !== 'visible') return;
  // Only a fixed path. Never send URL parameters, fragments, titles or form values.
  void fetch('https://' + code + '.goatcounter.com/count?p=' + encodeURIComponent(path), {
    mode: 'no-cors', credentials: 'omit', referrerPolicy: 'no-referrer',
    cache: 'no-store', keepalive: true
  }).catch(() => {});
  previous = view;
}

export function usePublicViews(allowed: boolean, view: string) {
  useEffect(() => {
    if (!allowed) {
      previous = '';
      return;
    }
    const count = () => record(view);
    count();
    document.addEventListener('visibilitychange', count);
    return () => document.removeEventListener('visibilitychange', count);
  }, [allowed, view]);
}
