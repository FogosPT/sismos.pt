import { defineMiddleware } from 'astro:middleware';
import { externalLinksInNewTab } from './lib/links';
import { unavailable } from './lib/unavailable';

/**
 * A page that throws (an upstream failed) answers 503, never Astro's 404.
 * External links always open in a new tab, in every server-rendered page.
 */
export const onRequest = defineMiddleware(async (ctx, next) => {
  let res: Response;
  try {
    res = await next();
  } catch (e) {
    console.error(`[503] ${ctx.url.pathname}:`, (e as Error).message);
    return unavailable();
  }
  if (!res.headers.get('content-type')?.includes('text/html')) return res;
  const headers = new Headers(res.headers);
  headers.delete('content-length');
  return new Response(externalLinksInNewTab(await res.text()), { status: res.status, statusText: res.statusText, headers });
});
