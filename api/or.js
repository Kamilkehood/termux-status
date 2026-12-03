export const config = { runtime: 'edge' };
export default async function handler(req) {
  const url = new URL(req.url);
  const path = url.searchParams.get('path') || '/api/v1/models';
  const headers = new Headers(req.headers);
  headers.delete('host');
  headers.delete('x-forwarded-for');
  headers.delete('x-real-ip');
  headers.delete('x-vercel-forwarded-for');
  const init = {
    method: req.method,
    headers,
    body: ['GET', 'HEAD'].includes(req.method) ? undefined : req.body,
  };
  return fetch('https://openrouter.ai' + path, init);
}
