/** Seconds a crawler or browser should wait before asking again. */
export const RETRY_AFTER_SECONDS = 300;

/**
 * Answer for a page that failed because an upstream (api.fogos.pt) is down or
 * rate-limiting us. A 503 with Retry-After tells crawlers to come back later;
 * the 404 Astro would otherwise serve makes Google drop the page.
 */
export function unavailable(): Response {
  const html = `<!doctype html>
<html lang="pt-PT">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Temporariamente indisponível · sismos.pt</title></head>
<body><main><h1>Temporariamente indisponível</h1><p>Não foi possível obter os dados dos sismos. Tente de novo dentro de alguns minutos.</p><p><a href="/">Voltar ao início</a></p></main></body>
</html>
`;
  return new Response(html, {
    status: 503,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Retry-After': String(RETRY_AFTER_SECONDS), 'Cache-Control': 'no-store' },
  });
}
