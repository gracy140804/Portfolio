import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BLOCKED_PATHS = new Set([
  '/server.js',
  '/server.test.js',
  '/portfolio.test.js',
  '/package.json',
  '/package-lock.json',
  '/metadata.json',
]);

export function createApp() {
  const app = express();

  app.use((req, res, next) => {
    const normalized = path.posix.normalize(req.path);
    if (
      BLOCKED_PATHS.has(normalized) ||
      normalized.startsWith('/node_modules') ||
      normalized.split('/').some((seg) => seg.startsWith('.') && seg.length > 1)
    ) {
      return res.status(404).send('Not Found');
    }
    next();
  });

  const legacyRedirects = {
    '/about.html': '/#experience',
    '/skills.html': '/#skills',
    '/projects.html': '/#projects',
    '/contact.html': '/#contact',
  };

  app.use((req, res, next) => {
    if (req.path in legacyRedirects) {
      return res.redirect(302, legacyRedirects[req.path]);
    }
    next();
  });

  app.use(express.static(path.join(__dirname, 'public'), { dotfiles: 'deny' }));
  app.use(express.static(__dirname, { dotfiles: 'deny' }));

  app.get('/', (_req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
  });

  return app;
}

const isMain =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);

if (isMain) {
  const port = Number(process.env.PORT) || 3000;
  const host = '0.0.0.0';
  const app = createApp();

  app.listen(port, host, () => {
    console.log(`Server running at http://${host}:${port}`);
  });
}
