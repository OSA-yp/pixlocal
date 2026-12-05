import { analyticsConfig } from "@/lib/config";

/**
 * GA4 + Yandex Metrika в статическом HTML (не next/script + lazyOnload):
 * иначе при `output: "export"` код остаётся только в RSC-payload.
 * Один билд на .app и .ru — скрипты выбираются по hostname в браузере.
 * Метрика инициализируется только на pixlocal.ru / www.pixlocal.ru (без noscript-пикселя в HTML).
 * События: file_select, download, zip_download — web/src/lib/track.ts
 */
export function Analytics() {
  const { ga4Id, ga4IdRu, ymId } = analyticsConfig;

  if (!ga4Id && !ga4IdRu && !ymId) return null;

  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
(function(){
  var appId = ${JSON.stringify(ga4Id)};
  var ruId = ${JSON.stringify(ga4IdRu)};
  var ymId = ${JSON.stringify(ymId)};
  var host = (location.hostname || "").toLowerCase();
  var isRu = host === "pixlocal.ru" || host === "www.pixlocal.ru";

  var id = isRu ? (ruId || appId) : (appId || ruId);
  if (id) {
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    window.gtag = gtag;
    gtag("js", new Date());
    gtag("config", id);
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(s);
  }

  if (isRu && ymId) {
    (function(m,e,t,r,i,k,a){
      m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
      m[i].l=1*new Date();
      for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
      k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a);
    })(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
    window.ym(Number(ymId), "init", {
      clickmap: true,
      trackLinks: true,
      accurateTrackBounce: true
    });
  }
})();
`.trim(),
      }}
    />
  );
}
