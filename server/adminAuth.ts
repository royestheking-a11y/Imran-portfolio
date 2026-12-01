import { randomBytes, scrypt as deriveKey, timingSafeEqual } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { resolve } from 'node:path';
import { promisify } from 'node:util';

const scrypt = promisify(deriveKey);
const cookieName = 'imran_admin';
const sessionLifetime = 8 * 60 * 60 * 1000;
const attemptWindow = 60_000;
const loopbackHosts = new Set(['localhost', '127.0.0.1', '[::1]']);
const loopbackAddresses = new Set(['127.0.0.1', '::1', '::ffff:127.0.0.1']);

export function isLocalAdminRequest(request: IncomingMessage, action?: string) {
  const host = request.headers.host ?? '';
  const hostname = host.replace(/:\d+$/, '');
  if (!loopbackAddresses.has(request.socket.remoteAddress ?? '') || !loopbackHosts.has(hostname)) return false;
  return !action || (request.headers.origin === `http://${host}` && request.headers['x-portfolio-action'] === action);
}

type Credentials = { username: string; salt: string; hash: string };

async function readCredentials(path: string): Promise<Credentials | null> {
  try {
    return JSON.parse(await readFile(path, 'utf8')) as Credentials;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null;
    throw error;
  }
}

async function readLogin(request: IncomingMessage): Promise<{ username: string; password: string } | null> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > 4096) return null;
    chunks.push(chunk);
  }
  try {
    const { username, password } = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (typeof username !== 'string' || typeof password !== 'string' || username.length > 64 || password.length > 256) return null;
    return { username: username.trim().toLowerCase(), password };
  } catch {
    return null;
  }
}

export function createAdminAuth(root: string) {
  const credentialsPath = resolve(root, '.portfolio-admin.local');
  const sessions = new Map<string, { username: string; expires: number }>();
  let attempts: number[] = [];
  let creatingAccount = false;

  const tokenFrom = (request: IncomingMessage) => request.headers.cookie?.match(/(?:^|;\s*)imran_admin=([a-f0-9]{64})(?:;|$)/)?.[1];
  const cookie = (token: string, maxAge: number) => `${cookieName}=${token}; Path=/__portfolio; HttpOnly; SameSite=Strict; Max-Age=${maxAge}`;
  const sessionFor = (request: IncomingMessage) => {
    for (const [token, session] of sessions) if (session.expires <= Date.now()) sessions.delete(token);
    return sessions.get(tokenFrom(request) ?? '');
  };

  async function handle(request: IncomingMessage, response: ServerResponse, action: string) {
    const reply = (status: number, data: object) => {
      response.statusCode = status;
      response.setHeader('Cache-Control', 'no-store');
      response.setHeader('Content-Type', 'application/json; charset=utf-8');
      response.end(JSON.stringify(data));
    };
    if (!isLocalAdminRequest(request, action === 'session' ? undefined : action)) {
      return reply(403, { error: 'Open the admin on this computer using its local address.' });
    }

    try {
      if (action === 'session' && request.method === 'GET') {
        const session = sessionFor(request);
        const credentials = await readCredentials(credentialsPath);
        return reply(200, { user: session?.username ?? null, needsSetup: !credentials });
      }
      if (request.method !== 'POST' || !['setup', 'login', 'logout'].includes(action)) {
        return reply(405, { error: 'This action is unavailable.' });
      }
      if (action === 'logout') {
        sessions.delete(tokenFrom(request) ?? '');
        response.setHeader('Set-Cookie', cookie('', 0));
        return reply(200, { user: null });
      }
      if (request.headers['content-type'] !== 'application/json' || Number(request.headers['content-length']) > 4096) {
        return reply(400, { error: 'Enter a valid username and password.' });
      }
      attempts = attempts.filter(attempt => attempt > Date.now() - attemptWindow);
      if (attempts.length >= 6) return reply(429, { error: 'Too many attempts. Try again in one minute.' });
      attempts.push(Date.now());

      const login = await readLogin(request);
      if (!login || !login.username || !login.password) return reply(400, { error: 'Enter your username and password.' });

      if (action === 'setup') {
        if (!/^[a-z0-9._-]{3,64}$/.test(login.username) || login.password.length < 12) {
          return reply(400, { error: 'Use a username with at least three letters or numbers and a password of at least twelve characters.' });
        }
        if (creatingAccount) return reply(409, { error: 'Account setup is already in progress.' });
        creatingAccount = true;
        try {
          if (await readCredentials(credentialsPath)) return reply(409, { error: 'An account already exists. Sign in to continue.' });
          const salt = randomBytes(16).toString('hex');
          const hash = (await scrypt(login.password, salt, 64) as Buffer).toString('hex');
          await writeFile(credentialsPath, JSON.stringify({ username: login.username, salt, hash }), { flag: 'wx', mode: 0o600 });
        } catch (error) {
          if ((error as NodeJS.ErrnoException).code === 'EEXIST') return reply(409, { error: 'An account already exists. Sign in to continue.' });
          throw error;
        } finally {
          creatingAccount = false;
        }
      } else {
        const credentials = await readCredentials(credentialsPath);
        if (!credentials) return reply(409, { error: 'Create your admin account first.' });
        const derived = await scrypt(login.password, credentials.salt, 64) as Buffer;
        const expected = Buffer.from(credentials.hash, 'hex');
        if (derived.length !== expected.length || !timingSafeEqual(derived, expected) || credentials.username !== login.username) {
          return reply(401, { error: 'The username or password is incorrect.' });
        }
      }

      sessions.delete(tokenFrom(request) ?? '');
      const token = randomBytes(32).toString('hex');
      sessions.set(token, { username: login.username, expires: Date.now() + sessionLifetime });
      attempts = [];
      response.setHeader('Set-Cookie', cookie(token, sessionLifetime / 1000));
      return reply(200, { user: login.username });
    } catch {
      return reply(500, { error: 'The local account could not be accessed.' });
    }
  }

  return { handle, sessionFor };
}
