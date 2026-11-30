import { describe, expect, it } from 'vitest';
import { RETRY_AFTER_SECONDS, unavailable } from '../src/lib/unavailable';

describe('unavailable', () => {
  it('is a temporary error crawlers retry, never cached', async () => {
    const res = unavailable();
    expect(res.status).toBe(503);
    expect(res.headers.get('Retry-After')).toBe(String(RETRY_AFTER_SECONDS));
    expect(res.headers.get('Cache-Control')).toBe('no-store');
    const html = await res.text();
    expect(html).toContain('<html lang="pt-PT">');
    expect(html).toMatch(/<title>[^<]+<\/title>/);
    expect(html).toContain('<main><h1>');
  });
});
