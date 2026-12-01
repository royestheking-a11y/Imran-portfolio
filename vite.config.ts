import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { pageMetadata } from './src/pageMetadata';
import { readFileSync } from 'node:fs';
import { mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { randomUUID } from 'node:crypto';
import { defaultContent, isPublicContent } from './src/data/cmsData';
import { imageExtensions, maxImageBytes } from './src/data/imageUpload';
import { projectMetadata, projectPath } from './src/projectRoutes';

const escapeHtml = (value: string) => value
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;');

import { createAdminAuth, isLocalAdminRequest } from './server/adminAuth';
const maxSnapshotBytes = 2 * 1024 * 1024;

function matchesImageSignature(data: Buffer, mime: string) {
  switch (mime) {
    case 'image/jpeg': return data.length >= 4 && data.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]));
    case 'image/png': return data.length >= 24 && data.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    case 'image/webp': return data.length >= 16 && data.toString('ascii', 0, 4) === 'RIFF' && data.toString('ascii', 8, 12) === 'WEBP';
    case 'image/gif': return data.length >= 13 && ['GIF87a', 'GIF89a'].includes(data.toString('ascii', 0, 6));
    case 'image/avif': return data.length >= 16 && data.toString('ascii', 4, 8) === 'ftyp'
      && ['avif', 'avis'].includes(data.toString('ascii', 8, 12));
    default: return false;
  }
}

export default defineConfig({
  server: {
    fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.portfolio-admin.local'] },
  },
  plugins: [
    react(),
    {
      name: 'portfolio-local-publishing',
      apply: 'serve',
      configureServer(server) {
        const auth = createAdminAuth(server.config.root);
        const destination = resolve(server.config.root, 'src/data/published.json');
        const uploads = resolve(server.config.publicDir, 'uploads');
        server.middlewares.use(async (request, response, next) => {
          // A preview can request a file before Vite's public-directory watcher sees the upload.
          const image = request.url?.match(/^\/uploads\/([a-f0-9-]{36}\.(jpg|png|webp|gif|avif))(?:\?.*)?$/);
          if (image && (request.method === 'GET' || request.method === 'HEAD')) {
            try {
              const data = await readFile(resolve(uploads, image[1]));
              const mime = Object.entries(imageExtensions).find(([, extension]) => extension === image[2])?.[0];
              response.setHeader('Content-Type', mime ?? 'application/octet-stream');
              response.setHeader('Content-Length', data.length);
              response.setHeader('X-Content-Type-Options', 'nosniff');
              return response.end(request.method === 'HEAD' ? undefined : data);
            } catch {
              response.statusCode = 404;
              return response.end();
            }
          }
          const authRoute = request.url?.match(/^\/__portfolio\/auth\/(session|setup|login|logout)$/);
          if (authRoute) return auth.handle(request, response, authRoute[1]);
          const isUpload = request.url === '/__portfolio/upload-image';
          if (!isUpload && request.url !== '/__portfolio/publish') return next();
          const action = isUpload ? 'upload-image' : 'publish';

          const respond = (status: number, message: string) => {
            response.statusCode = status;
            response.setHeader('Content-Type', 'text/plain; charset=utf-8');
            response.end(message);
          };
          if (!isLocalAdminRequest(request, action)) return respond(403, 'This action is available from the local admin page.');
          if (!auth.sessionFor(request)) return respond(401, 'Sign in to use this option.');
          if (request.method !== 'POST') return respond(405, 'Use the admin panel for this action.');
          const mime = request.headers['content-type'] ?? '';
          if (isUpload ? !Object.prototype.hasOwnProperty.call(imageExtensions, mime) : mime !== 'application/json') {
            return respond(415, isUpload ? 'Choose a supported image file.' : 'Choose a JSON draft.');
          }
          const limit = isUpload ? maxImageBytes : maxSnapshotBytes;
          const tooLarge = isUpload ? 'The image exceeds 10 MB.' : 'The draft exceeds the publishing size limit.';
          if (Number(request.headers['content-length']) > limit) return respond(413, tooLarge);

          const chunks: Buffer[] = [];
          let bytes = 0;
          let temporaryFile: string | undefined;
          try {
            for await (const chunk of request) {
              bytes += chunk.length;
              if (bytes > limit) return respond(413, tooLarge);
              chunks.push(chunk);
            }
            const body = Buffer.concat(chunks);
            if (isUpload) {
              if (!matchesImageSignature(body, mime)) return respond(415, 'The file content does not match the selected image format.');
              const filename = `${randomUUID()}.${imageExtensions[mime]}`;
              await mkdir(uploads, { recursive: true });
              temporaryFile = resolve(uploads, `${filename}.tmp`);
              await writeFile(temporaryFile, body, { flag: 'wx' });
              await rename(temporaryFile, resolve(uploads, filename));
              return respond(201, `/uploads/${filename}`);
            }
            let content: unknown;
            try {
              content = JSON.parse(body.toString('utf8'));
            } catch {
              return respond(400, 'The draft could not be read.');
            }
            if (!isPublicContent(content)) return respond(400, 'The draft contains invalid portfolio content.');
            const snapshot = Object.fromEntries(Object.keys(defaultContent).map(key => [key, content[key as keyof typeof content]]));
            temporaryFile = `${destination}.${randomUUID()}.tmp`;
            await writeFile(temporaryFile, JSON.stringify(snapshot, null, 2) + '\n', { flag: 'wx' });
            await rename(temporaryFile, destination);
            respond(200, 'Published.');
          } catch {
            respond(500, isUpload ? 'Could not save the image.' : 'Could not write the published snapshot.');
          } finally {
            if (temporaryFile) await unlink(temporaryFile).catch(() => {});
          }
        });
      },
    },
    {
      name: 'portfolio-page-metadata',
      apply: 'build',
      generateBundle: {
        order: 'post',
        handler(_options, bundle) {
          const index = bundle['index.html'];
          if (index?.type !== 'asset' || typeof index.source !== 'string') return;

          const template = index.source;
          const snapshot: unknown = JSON.parse(readFileSync('src/data/published.json', 'utf8'));
          if (snapshot !== null && !isPublicContent(snapshot)) throw new Error('The published portfolio snapshot is invalid.');
          const content = isPublicContent(snapshot) ? snapshot : defaultContent;
          const pages = { ...pageMetadata };
          pages['/'] = [
            content.settings.metaTitle || content.settings.siteName || pages['/'][0],
            content.settings.metaDescription || pages['/'][1],
          ];
          for (const project of content.projects) {
            pages[projectPath(project)] = projectMetadata(project);
          }

          for (const [path, [title, description]] of Object.entries(pages)) {
            if (path === '/admin') continue;

            const pageTitle = escapeHtml(title);
            const pageDescription = escapeHtml(description);
            const html = template
              .replace(/<title>.*?<\/title>/, `<title>${pageTitle}</title>`)
              .replace(/<meta name="description"[^>]*>/, [
                `<meta name="description" content="${pageDescription}" />`,
                '<meta property="og:type" content="website" />',
                `<meta property="og:title" content="${pageTitle}" />`,
                `<meta property="og:description" content="${pageDescription}" />`,
                '<meta name="twitter:card" content="summary" />',
                ...(path === '/404' ? ['<meta name="robots" content="noindex" />'] : []),
              ].join('\n    '));

            if (path === '/') {
              index.source = html;
            } else {
              this.emitFile({
                type: 'asset',
                fileName: path === '/404' ? '404.html' : `${path.slice(1)}/index.html`,
                source: html,
              });
            }
          }
        },
      },
    },
  ],
});
