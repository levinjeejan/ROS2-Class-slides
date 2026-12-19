import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import express from 'express';
import type { Request, Response } from 'express';

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';
const ROOT_DIR = process.cwd();
const DATA_DIR = path.resolve(ROOT_DIR, 'data');
const CURRICULUM_FILE = path.resolve(DATA_DIR, 'saved-curriculum.json');
const UPLOADS_DIR = path.resolve(DATA_DIR, 'uploads');
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');
const MAX_MEDIA_BYTES = 20 * 1024 * 1024; // 20 MB

const ALLOWED_MEDIA_TYPES: Record<string, { ext: string; kind: 'image' | 'video' }> = {
  'image/png': { ext: '.png', kind: 'image' },
  'image/jpeg': { ext: '.jpg', kind: 'image' },
  'image/webp': { ext: '.webp', kind: 'image' },
  'image/gif': { ext: '.gif', kind: 'image' },
  'image/avif': { ext: '.avif', kind: 'image' },
  'video/mp4': { ext: '.mp4', kind: 'video' },
  'video/webm': { ext: '.webm', kind: 'video' },
  'video/quicktime': { ext: '.mov', kind: 'video' },
};

const SAFE_MEDIA_FILENAME_RE = /^[a-f0-9-]+\.(png|jpg|jpeg|webp|gif|avif|mp4|webm|mov)$/i;

interface StoredCurriculumPayload {
  papers: Array<{
    id: string;
    modules: unknown[];
    [key: string]: unknown;
  }>;
  [key: string]: unknown;
}

function isValidCurriculum(value: unknown): value is StoredCurriculumPayload {
  if (!value || typeof value !== 'object') return false;
  const obj = value as Record<string, unknown>;
  if (!Array.isArray(obj.papers) || obj.papers.length === 0) return false;
  return obj.papers.every((paper) => {
    if (!paper || typeof paper !== 'object') return false;
    const p = paper as Record<string, unknown>;
    return typeof p.id === 'string' && Array.isArray(p.modules);
  });
}

function resolveInsideDir(baseDir: string, filename: string): string | null {
  const safeName = path.basename(filename);
  if (safeName !== filename || !SAFE_MEDIA_FILENAME_RE.test(safeName)) {
    return null;
  }
  const resolved = path.resolve(baseDir, safeName);
  if (!resolved.startsWith(baseDir + path.sep)) {
    return null;
  }
  return resolved;
}

function matchesMediaSignature(buf: Buffer, contentType: string): boolean {
  if (buf.length < 12) return false;
  switch (contentType) {
    case 'image/png':
      return buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
    case 'image/jpeg':
      return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
    case 'image/gif':
      return (
        buf.subarray(0, 6).toString('ascii') === 'GIF87a' ||
        buf.subarray(0, 6).toString('ascii') === 'GIF89a'
      );
    case 'image/webp':
      return (
        buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
        buf.subarray(8, 12).toString('ascii') === 'WEBP'
      );
    case 'image/avif':
    case 'video/mp4':
    case 'video/quicktime':
      return buf.subarray(4, 8).toString('ascii') === 'ftyp';
    case 'video/webm':
      return buf[0] === 0x1a && buf[1] === 0x45 && buf[2] === 0xdf && buf[3] === 0xa3;
    default:
      return false;
  }
}

async function ensureDataDirs(): Promise<void> {
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
}

async function readSavedCurriculum(): Promise<{
  curriculum: StoredCurriculumPayload;
  updatedAt: string;
} | null> {
  try {
    const [raw, stat] = await Promise.all([
      fs.readFile(CURRICULUM_FILE, 'utf8'),
      fs.stat(CURRICULUM_FILE),
    ]);
    const parsed: unknown = JSON.parse(raw);
    if (!isValidCurriculum(parsed)) return null;
    return { curriculum: parsed, updatedAt: stat.mtime.toISOString() };
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === 'ENOENT') return null;
    throw err;
  }
}

async function writeAtomicFile(targetPath: string, data: string | Buffer): Promise<void> {
  const tmpPath = `${targetPath}.${crypto.randomUUID()}.tmp`;
  await fs.writeFile(tmpPath, data);
  await fs.rename(tmpPath, targetPath);
}

async function startServer(): Promise<void> {
  await ensureDataDirs();

  const app = express();
  app.disable('x-powered-by');

  app.get('/api/curriculum', async (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    try {
      const saved = await readSavedCurriculum();
      if (!saved) {
        res.json({ exists: false, curriculum: null });
        return;
      }
      res.json({
        exists: true,
        curriculum: saved.curriculum,
        updatedAt: saved.updatedAt,
      });
    } catch {
      res.status(500).json({ error: 'Could not read saved curriculum file.' });
    }
  });

  app.put(
    '/api/curriculum',
    express.json({ limit: '25mb' }),
    async (req: Request, res: Response) => {
      res.setHeader('Cache-Control', 'no-store');
      try {
        const body = req.body as {
          curriculum?: unknown;
          preservePaper2IfEmpty?: boolean;
        };
        const candidate = body && typeof body === 'object' && 'curriculum' in body ? body.curriculum : body;

        if (!isValidCurriculum(candidate)) {
          res.status(400).json({ error: 'Invalid curriculum payload.' });
          return;
        }

        let toWrite: StoredCurriculumPayload = candidate;

        // Avoid wiping saved Paper 2 edits if the user saves a Paper 1 edit before Paper 2 is loaded.
        if (
          body &&
          typeof body === 'object' &&
          body.preservePaper2IfEmpty &&
          toWrite.papers[1] &&
          toWrite.papers[1].modules.length === 0
        ) {
          const existing = await readSavedCurriculum();
          if (existing?.curriculum.papers[1]?.modules.length) {
            toWrite = {
              ...toWrite,
              papers: toWrite.papers.map((paper, idx) =>
                idx === 1 ? existing.curriculum.papers[1] : paper
              ),
            };
          }
        }

        await ensureDataDirs();
        await writeAtomicFile(CURRICULUM_FILE, JSON.stringify(toWrite, null, 2));
        res.json({ ok: true, updatedAt: new Date().toISOString() });
      } catch {
        res.status(500).json({ error: 'Could not save curriculum file.' });
      }
    }
  );

  app.delete('/api/curriculum', async (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    try {
      await fs.unlink(CURRICULUM_FILE);
      res.json({ ok: true });
    } catch (err) {
      if ((err as NodeJS.ErrnoException)?.code === 'ENOENT') {
        res.json({ ok: true });
        return;
      }
      res.status(500).json({ error: 'Could not remove saved curriculum file.' });
    }
  });

  app.post(
    '/api/media',
    express.raw({ type: '*/*', limit: MAX_MEDIA_BYTES }),
    async (req: Request, res: Response) => {
      res.setHeader('Cache-Control', 'no-store');
      try {
        const rawContentType = (req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
        const mediaMeta = ALLOWED_MEDIA_TYPES[rawContentType];
        if (!mediaMeta) {
          res.status(415).json({
            error: 'Unsupported file type. Use PNG, JPG, WebP, GIF, AVIF, MP4, WebM, or MOV.',
          });
          return;
        }

        const buf = req.body;
        if (!Buffer.isBuffer(buf) || buf.length === 0) {
          res.status(400).json({ error: 'Empty upload.' });
          return;
        }
        if (buf.length > MAX_MEDIA_BYTES) {
          res.status(413).json({ error: 'File is too large (max 20 MB).' });
          return;
        }
        if (!matchesMediaSignature(buf, rawContentType)) {
          res.status(400).json({ error: 'File contents do not match the declared media type.' });
          return;
        }

        const filename = `${crypto.randomUUID()}${mediaMeta.ext}`;
        const targetPath = resolveInsideDir(UPLOADS_DIR, filename);
        if (!targetPath) {
          res.status(400).json({ error: 'Invalid target filename.' });
          return;
        }

        await ensureDataDirs();
        await writeAtomicFile(targetPath, buf);

        res.status(201).json({
          url: `/api/media/${filename}`,
          type: mediaMeta.kind,
          filename,
        });
      } catch {
        res.status(500).json({ error: 'Could not save uploaded file.' });
      }
    }
  );

  app.get('/api/media/:filename', async (req: Request, res: Response) => {
    const filename = String(req.params.filename || '');
    const resolved = resolveInsideDir(UPLOADS_DIR, filename);
    if (!resolved) {
      res.status(400).json({ error: 'Invalid media filename.' });
      return;
    }

    try {
      await fs.access(resolved);
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Content-Security-Policy', "default-src 'none'; sandbox");
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      res.sendFile(resolved);
    } catch {
      res.status(404).json({ error: 'Media file not found.' });
    }
  });

  app.delete('/api/media/:filename', async (req: Request, res: Response) => {
    const filename = String(req.params.filename || '');
    const resolved = resolveInsideDir(UPLOADS_DIR, filename);
    if (!resolved) {
      res.status(400).json({ error: 'Invalid media filename.' });
      return;
    }

    try {
      await fs.unlink(resolved);
      res.json({ ok: true });
    } catch (err) {
      if ((err as NodeJS.ErrnoException)?.code === 'ENOENT') {
        res.json({ ok: true });
        return;
      }
      res.status(500).json({ error: 'Could not delete media file.' });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(DIST_DIR));
    app.use((req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'Not found.' });
        return;
      }
      res.sendFile(path.resolve(DIST_DIR, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
