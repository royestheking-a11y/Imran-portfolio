import { createHash, createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { BlobPreconditionFailedError, get, put } from '@vercel/blob';
import { isPublicContent, pickPublicContent } from '../src/data/cmsData.js';
import { imageExtensions, maxHostedImageBytes } from '../src/data/imageUpload.js';
import { matchesImageSignature } from '../server/imageSignature.js';

const snapshotPath = 'portfolio/published.json';
const sessionSeconds = 2 * 60 * 60;
const cookieName = '__Host-imran_admin';
const headers = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };

const json = (value: object, status = 200, extraHeaders: Record<string, string> = {}) =>
  Response.json(value, { status, headers: { ...headers, ...extraHeaders } });
const message = (value: string, status: number) => new Response(value, { status, headers });
const cookie = (value: string, age: number) => `${cookieName}=${value}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${age}`;

function equal(a: string, b: string) {
  const digest = (value: string) => createHash('sha256').update(value).digest();
  return timingSafeEqual(digest(a), digest(b));
}

function signature(secret: string, username: string, password: string, expires: string) {
  return createHmac('sha256', secret).update(JSON.stringify([username, password, expires])).digest('hex');
}

function signedIn(request: Request, username: string, password: string, secret: string) {
  const value = request.headers.get('cookie')?.match(/(?:^|;\s*)__Host-imran_admin=(\d{10})\.([a-f0-9]{64})(?:;|$)/);
  return Boolean(value && Number(value[1]) > Math.floor(Date.now() / 1000)
    && equal(value[2], signature(secret, username, password, value[1])));
}

async function readPublished() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return null;
  return get(snapshotPath, { access: 'private', useCache: false });
}

export default {
  async fetch(request: Request) {
    const url = new URL(request.url);
    const action = url.searchParams.get('action');
    const username = process.env.PORTFOLIO_ADMIN_USERNAME?.trim().toLowerCase();
    const password = process.env.PORTFOLIO_ADMIN_PASSWORD;
    const secret = process.env.PORTFOLIO_SESSION_SECRET;
    const configured = Boolean(username && password && password.length >= 16 && secret && secret.length >= 32);
    try {
      if (request.method === 'GET' && action === 'content') {
        const blob = await readPublished();
        if (!blob || blob.statusCode !== 200) return json({ content: null, version: null });
        return json({ content: await new Response(blob.stream).json(), version: blob.blob.etag });
      }

      if (request.method === 'GET' && action === 'image') {
        const name = url.searchParams.get('name') || '';
        if (!/^[a-f0-9-]{36}\.(jpg|png|webp|gif|avif)$/.test(name)) return message('Image not found.', 404);
        const blob = await get(`portfolio/images/${name}`, { access: 'private' });
        if (!blob || blob.statusCode !== 200) return message('Image not found.', 404);
        return new Response(blob.stream, { headers: {
          ...headers, 'Content-Type': blob.blob.contentType,
          'Cache-Control': 'public, max-age=31536000, immutable',
        } });
      }

      if (request.method === 'GET' && action === 'session') {
        if (!configured) return json({ error: 'The hosted admin account has not been configured in Vercel.' }, 503);
        return json({ user: signedIn(request, username!, password!, secret!) ? username : null, needsSetup: false });
      }

      if (request.method !== 'POST' || !['login', 'logout', 'upload-image', 'publish'].includes(action ?? '')) {
        return message('Not found.', 404);
      }
      if (request.headers.get('origin') !== url.origin || request.headers.get('X-Portfolio-Action') !== action) {
        return message('This request must come from the admin page.', 403);
      }

      if (action === 'logout') return json({ user: null }, 200, { 'Set-Cookie': cookie('', 0) });
      if (!configured) return json({ error: 'The hosted admin account has not been configured in Vercel.' }, 503);

      if (action === 'login') {
        if (request.headers.get('content-type') !== 'application/json') return json({ error: 'Invalid sign-in request.' }, 400);
        const payload = await request.text();
        if (payload.length > 4096) return json({ error: 'Invalid sign-in request.' }, 400);
        let login: unknown;
        try { login = JSON.parse(payload); } catch { return json({ error: 'Invalid sign-in request.' }, 400); }
        const account = login as { username?: unknown; password?: unknown } | null;
        if (typeof account?.username !== 'string' || typeof account.password !== 'string'
          || !equal(account.password, password!) || !equal(account.username.trim().toLowerCase(), username!)) {
          return json({ error: 'The username or password is incorrect.' }, 401);
        }
        const expires = String(Math.floor(Date.now() / 1000) + sessionSeconds);
        return json({ user: username }, 200, { 'Set-Cookie': cookie(`${expires}.${signature(secret!, username!, password!, expires)}`, sessionSeconds) });
      }

      if (!signedIn(request, username!, password!, secret!)) return message('Sign in again to continue.', 401);
      if (!process.env.BLOB_READ_WRITE_TOKEN) return message('Connect a Private Vercel Blob store in Project Settings to publish or upload images.', 503);

      if (action === 'upload-image') {
        const type = request.headers.get('content-type') ?? '';
        if (!Object.prototype.hasOwnProperty.call(imageExtensions, type)) return message('Choose a supported image file.', 415);
        if (Number(request.headers.get('content-length')) > maxHostedImageBytes) return message('Choose an image up to 4 MB.', 413);
        const image = Buffer.from(await request.arrayBuffer());
        if (image.length > maxHostedImageBytes) return message('Choose an image up to 4 MB.', 413);
        if (!matchesImageSignature(image, type)) return message('The file content does not match the image format.', 415);
        const name = `${randomUUID()}.${imageExtensions[type]}`;
        await put(`portfolio/images/${name}`, image, {
          access: 'private', contentType: type,
        });
        return message(`/__portfolio/images/${name}`, 201);
      }

      if (request.headers.get('content-type') !== 'application/json') return message('Choose a JSON draft.', 415);
      const body = await request.text();
      if (Buffer.byteLength(body) > 2 * 1024 * 1024) return message('The draft exceeds the publishing size limit.', 413);
      let parsed: unknown;
      try { parsed = JSON.parse(body); } catch { return message('The draft could not be read.', 400); }
      if (!isPublicContent(parsed)) return message('The draft contains invalid portfolio content.', 400);
      const expectedVersion = request.headers.get('If-Match');
      const current = await readPublished();
      if (current?.statusCode === 200) await current.stream.cancel();
      if ((current?.blob.etag ?? null) !== expectedVersion) {
        return message('The published portfolio changed in another session. Back up your draft before loading live content.', 409);
      }
      const snapshot = pickPublicContent(parsed);
      const blob = await put(snapshotPath, JSON.stringify(snapshot), {
        access: 'private', contentType: 'application/json', cacheControlMaxAge: 60,
        allowOverwrite: Boolean(expectedVersion), ...(expectedVersion ? { ifMatch: expectedVersion } : {}),
      });
      return json({ version: blob.etag });
    } catch (error) {
      if (error instanceof BlobPreconditionFailedError) {
        return message('The published portfolio changed in another session. Back up your draft before merging those changes.', 409);
      }
      return action === 'session' || action === 'login'
        ? json({ error: 'The hosted admin service is temporarily unavailable.' }, 500)
        : message('Could not access portfolio storage. Check the Vercel Blob connection.', 502);
    }
  },
};
