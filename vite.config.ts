import fs from 'node:fs';
import type { IncomingMessage, ServerResponse } from 'node:http';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';

interface MiddlewareStack {
  use: (fn: (req: IncomingMessage, res: ServerResponse, next: () => void) => void) => unknown;
}

function parseAcceptQuality(accept: string, targetTypes: string[]): number {
  let bestQ = 0;
  for (const part of accept.split(',')) {
    const [rawType, ...params] = part.trim().toLowerCase().split(';');
    if (!targetTypes.includes(rawType)) continue;
    let q = 1;
    for (const param of params) {
      const [key, val] = param.trim().split('=');
      if (key === 'q' && val !== undefined) {
        const parsed = Number.parseFloat(val);
        if (!Number.isNaN(parsed)) q = parsed;
      }
    }
    if (q > bestQ) bestQ = q;
  }
  return bestQ;
}

function prefersMarkdown(acceptHeader: string | undefined): boolean {
  if (!acceptHeader) return false;
  const markdownQ = parseAcceptQuality(acceptHeader, [
    'text/markdown',
    'text/x-markdown',
    'text/plain',
  ]);
  if (markdownQ <= 0) return false;
  const htmlQ = parseAcceptQuality(acceptHeader, ['text/html', 'application/xhtml+xml']);
  return markdownQ >= htmlQ;
}

function attachMarkdownMiddleware(middlewares: MiddlewareStack, publicDir: string): void {
  middlewares.use((req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const rawPathname = (req.url || '/').split('?')[0];
    const pathname = rawPathname.replace(/^\/workbench(?=\/|$)/, '') || '/';
    const isMarkdownRoute = pathname === '/index.md' || pathname === '/home.md' || pathname === '/.md';
    const isLlmsRoute = pathname === '/llms.txt';

    if (isLlmsRoute) {
      const content = fs.readFileSync(path.join(publicDir, 'llms.txt'), 'utf8');
      res.writeHead(200, {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Robots-Tag': 'all',
        'Cache-Control': 'public, max-age=3600',
        Vary: 'Accept',
      });
      res.end(content);
      return;
    }

    if (isMarkdownRoute || (pathname === '/' && prefersMarkdown(req.headers.accept))) {
      const content = fs.readFileSync(path.join(publicDir, 'index.md'), 'utf8');
      res.writeHead(200, {
        'Content-Type': 'text/markdown; charset=utf-8',
        'X-Robots-Tag': 'all',
        'Cache-Control': 'public, max-age=3600',
        Vary: 'Accept',
      });
      res.end(content);
      return;
    }

    if (pathname === '/') {
      res.setHeader('Vary', 'Accept');
    }

    next();
  });
}

function agenticMarkdownPlugin(): Plugin {
  const publicDir = path.resolve(process.cwd(), 'public');
  return {
    name: 'agentic-markdown-negotiation',
    configureServer(server) {
      attachMarkdownMiddleware(server.middlewares, publicDir);
    },
    configurePreviewServer(server) {
      attachMarkdownMiddleware(server.middlewares, publicDir);
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  base: "/workbench/",
  plugins: [react(), tailwindcss(), agenticMarkdownPlugin()],
  build: {
    chunkSizeWarningLimit: 550,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'vendor-react', test: /node_modules\/(react|react-dom|scheduler)/ },
            { name: 'vendor-motion', test: /node_modules\/(framer-motion|motion-dom|motion-utils)/ },
            { name: 'vendor-gsap', test: /node_modules\/(gsap|lenis)/ },
            { name: 'vendor-three', test: /node_modules\/three/ },
          ],
        },
      },
    },
  },
});
