import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import {
  checkAuthRateLimit,
  createAdminSession,
  getEnvAdminPassword,
  isSetupNeeded,
  requireAdmin,
  revokeSessionToken,
  setAdminPasswordHash,
  updateAdminPasswordHash,
  verifyAdminPassword,
  verifyBearerToken,
} from './server/auth.ts';
import {
  db,
  getCakeById,
  getCakes,
  getCategories,
  getCategoryById,
  getPublicSitePayload,
  updateSiteSettings,
  UPLOADS_DIR,
} from './server/db.ts';
import type { SiteSettings } from './src/types.ts';

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const MAX_IMAGE_BYTES = 15 * 1024 * 1024;

const ALLOWED_IMAGE_MIME: Record<string, { ext: string; mime: string }> = {
  'image/jpeg': { ext: 'jpg', mime: 'image/jpeg' },
  'image/jpg': { ext: 'jpg', mime: 'image/jpeg' },
  'image/png': { ext: 'png', mime: 'image/png' },
  'image/webp': { ext: 'webp', mime: 'image/webp' },
  'image/gif': { ext: 'gif', mime: 'image/gif' },
};

function matchesImageMagicBytes(buf: Buffer, ext: string): boolean {
  if (buf.length < 12) return false;
  if (ext === 'jpg') {
    return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  if (ext === 'png') {
    return (
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47 &&
      buf[4] === 0x0d &&
      buf[5] === 0x0a &&
      buf[6] === 0x1a &&
      buf[7] === 0x0a
    );
  }
  if (ext === 'webp') {
    return (
      buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buf.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }
  if (ext === 'gif') {
    const hdr = buf.subarray(0, 6).toString('ascii');
    return hdr === 'GIF87a' || hdr === 'GIF89a';
  }
  return false;
}

function saveBase64Image(dataUrl: string): string {
  const match = /^data:(image\/[a-zA-Z0-9+.-]+);base64,([A-Za-z0-9+/=]+)$/.exec(
    dataUrl.trim()
  );
  if (!match) {
    throw new Error('Invalid image data format.');
  }

  const mimeKey = match[1].toLowerCase();
  const spec = ALLOWED_IMAGE_MIME[mimeKey];
  if (!spec) {
    throw new Error('Unsupported image format. Please use JPG, PNG, WebP, or GIF.');
  }

  const buffer = Buffer.from(match[2], 'base64');
  if (buffer.length === 0 || buffer.length > MAX_IMAGE_BYTES) {
    throw new Error('Image size must be between 1 byte and 15 MB.');
  }

  if (!matchesImageMagicBytes(buffer, spec.ext)) {
    throw new Error('File contents do not match the declared image format.');
  }

  const fileName = `${crypto.randomUUID()}.${spec.ext}`;
  const targetPath = path.resolve(UPLOADS_DIR, fileName);
  if (!targetPath.startsWith(UPLOADS_DIR + path.sep)) {
    throw new Error('Invalid upload path.');
  }

  fs.writeFileSync(targetPath, buffer);
  return `/uploads/${fileName}`;
}

function deleteUploadedFileIfLocal(imageUrl: string): void {
  if (!imageUrl || !imageUrl.startsWith('/uploads/')) return;
  const fileName = imageUrl.slice('/uploads/'.length);
  if (!/^[a-zA-Z0-9_-]+\.(jpg|png|webp|gif)$/.test(fileName)) return;
  const resolved = path.resolve(UPLOADS_DIR, fileName);
  if (!resolved.startsWith(UPLOADS_DIR + path.sep)) return;
  if (fs.existsSync(resolved)) {
    try {
      fs.unlinkSync(resolved);
    } catch {
      // Ignore file removal failures
    }
  }
}

function sanitizeSafeUrl(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/uploads/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return '';
  }
  return '';
}

function makeSlug(text: string): string {
  const base = text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base || `cat-${crypto.randomBytes(3).toString('hex')}`;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '22mb' }));

  // Serve uploaded real photographs with path-traversal protection
  app.get('/uploads/:filename', (req, res) => {
    const filename = String(req.params.filename || '');
    if (!/^[a-zA-Z0-9_-]+\.(jpg|png|webp|gif)$/.test(filename)) {
      res.status(404).end();
      return;
    }

    const resolved = path.resolve(UPLOADS_DIR, filename);
    if (!resolved.startsWith(UPLOADS_DIR + path.sep) || !fs.existsSync(resolved)) {
      res.status(404).end();
      return;
    }

    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.sendFile(resolved);
  });

  // Public storefront endpoint
  app.get('/api/site', (_req, res) => {
    res.json(getPublicSitePayload());
  });

  // Auth status
  app.get('/api/auth/status', (req, res) => {
    res.json({
      authenticated: verifyBearerToken(req.headers.authorization),
      needsSetup: isSetupNeeded(),
      envManaged: getEnvAdminPassword() !== null,
    });
  });

  // One-time initial admin password setup when ADMIN_PASSWORD env var is unset
  app.post('/api/auth/setup', checkAuthRateLimit, (req, res) => {
    if (!isSetupNeeded()) {
      res.status(403).json({ error: 'Admin password is already configured.' });
      return;
    }

    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (password.length < 4 || password.length > 128) {
      res.status(400).json({ error: 'Password must be between 4 and 128 characters.' });
      return;
    }

    const created = setAdminPasswordHash(password);
    if (!created) {
      res.status(403).json({ error: 'Admin password is already configured.' });
      return;
    }

    const session = createAdminSession();
    res.status(201).json(session);
  });

  // Server-side login
  app.post('/api/auth/login', checkAuthRateLimit, (req, res) => {
    if (isSetupNeeded()) {
      res.status(409).json({
        error: 'Initial admin password setup required.',
        needsSetup: true,
      });
      return;
    }

    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!password || !verifyAdminPassword(password)) {
      res.status(401).json({ error: 'Invalid password.' });
      return;
    }

    const session = createAdminSession();
    res.json(session);
  });

  // Logout
  app.post('/api/auth/logout', (req, res) => {
    revokeSessionToken(req.headers.authorization);
    res.json({ ok: true });
  });

  // Change password (when not overridden by ADMIN_PASSWORD secret)
  app.post('/api/auth/change-password', requireAdmin, (req, res) => {
    if (getEnvAdminPassword() !== null) {
      res.status(400).json({
        error: 'Password is managed by the ADMIN_PASSWORD environment secret.',
      });
      return;
    }

    const currentPassword =
      typeof req.body?.currentPassword === 'string' ? req.body.currentPassword : '';
    const newPassword =
      typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';

    if (!verifyAdminPassword(currentPassword)) {
      res.status(401).json({ error: 'Current password is incorrect.' });
      return;
    }
    if (newPassword.length < 4 || newPassword.length > 128) {
      res.status(400).json({ error: 'New password must be 4 to 128 characters.' });
      return;
    }

    updateAdminPasswordHash(newPassword);
    res.json({ ok: true });
  });

  // Protected: Update site settings & optional logo upload
  app.put('/api/admin/settings', requireAdmin, (req, res) => {
    const body = req.body ?? {};
    const patch: Partial<SiteSettings> = {};

    const stringKeys: (keyof SiteSettings)[] = [
      'phoneDisplay',
      'whatsappNumber',
      'instagramHandle',
      'locationFr',
      'locationAr',
      'locationEn',
      'heroHeadlineFr',
      'heroHeadlineAr',
      'heroHeadlineEn',
      'heroDescFr',
      'heroDescAr',
      'heroDescEn',
      'customTitleFr',
      'customTitleAr',
      'customTitleEn',
      'customIntroFr',
      'customIntroAr',
      'customIntroEn',
      'customNoteFr',
      'customNoteAr',
      'customNoteEn',
      'orderNoticeFr',
      'orderNoticeAr',
      'orderNoticeEn',
      'aboutTitleFr',
      'aboutTitleAr',
      'aboutTitleEn',
      'aboutBodyFr',
      'aboutBodyAr',
      'aboutBodyEn',
      'instagramTitleFr',
      'instagramTitleAr',
      'instagramTitleEn',
      'footerReminderFr',
      'footerReminderAr',
      'footerReminderEn',
    ];

    for (const key of stringKeys) {
      if (typeof body[key] === 'string') {
        patch[key] = body[key].trim();
      }
    }

    if (typeof body.instagramUrl === 'string') {
      const safeIg = sanitizeSafeUrl(body.instagramUrl);
      if (body.instagramUrl.trim() && !safeIg) {
        res.status(400).json({ error: 'Invalid Instagram URL.' });
        return;
      }
      patch.instagramUrl = safeIg;
    }

    if (typeof body.phoneDisplay === 'string' && !body.whatsappNumber) {
      const digits = body.phoneDisplay.replace(/\D/g, '');
      if (digits) {
        patch.whatsappNumber = digits;
      }
    }

    if (typeof body.logoDataUrl === 'string' && body.logoDataUrl.startsWith('data:image/')) {
      try {
        const previousLogo = getPublicSitePayload().settings.logoUrl;
        patch.logoUrl = saveBase64Image(body.logoDataUrl);
        if (previousLogo) {
          deleteUploadedFileIfLocal(previousLogo);
        }
      } catch (err) {
        res.status(400).json({ error: (err as Error).message });
        return;
      }
    } else if (body.removeLogo === true) {
      const previousLogo = getPublicSitePayload().settings.logoUrl;
      patch.logoUrl = '';
      if (previousLogo) {
        deleteUploadedFileIfLocal(previousLogo);
      }
    }

    const updated = updateSiteSettings(patch);
    res.json({ settings: updated });
  });

  // Protected: Create category
  app.post('/api/admin/categories', requireAdmin, (req, res) => {
    const labelFr = String(req.body?.labelFr ?? '').trim();
    const labelAr = String(req.body?.labelAr ?? '').trim() || labelFr;
    const labelEn = String(req.body?.labelEn ?? '').trim() || labelFr;
    const descFr = String(req.body?.descFr ?? '').trim();
    const descAr = String(req.body?.descAr ?? '').trim() || descFr;
    const descEn = String(req.body?.descEn ?? '').trim() || descFr;

    if (!labelFr && !labelAr) {
      res.status(400).json({ error: 'Category name is required.' });
      return;
    }

    const id = `${makeSlug(labelEn || labelFr || 'category')}_${crypto
      .randomBytes(2)
      .toString('hex')}`;
    const slug = `${makeSlug(labelEn || labelFr)}-${crypto.randomBytes(2).toString('hex')}`;
    const maxOrderRow = db
      .prepare('SELECT COALESCE(MAX(sort_order), 0) AS max_order FROM categories')
      .get() as { max_order: number };
    const sortOrder = maxOrderRow.max_order + 1;

    db.prepare(`
      INSERT INTO categories (
        id, slug, label_fr, label_ar, label_en, desc_fr, desc_ar, desc_en, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      slug,
      labelFr || labelAr,
      labelAr || labelFr,
      labelEn || labelFr,
      descFr,
      descAr,
      descEn,
      sortOrder
    );

    res.status(201).json({ category: getCategoryById(id), categories: getCategories() });
  });

  // Protected: Update category
  app.put('/api/admin/categories/:id', requireAdmin, (req, res) => {
    const existing = getCategoryById(String(req.params.id));
    if (!existing) {
      res.status(404).json({ error: 'Category not found.' });
      return;
    }

    const labelFr =
      typeof req.body?.labelFr === 'string' ? req.body.labelFr.trim() : existing.labelFr;
    const labelAr =
      typeof req.body?.labelAr === 'string' ? req.body.labelAr.trim() : existing.labelAr;
    const labelEn =
      typeof req.body?.labelEn === 'string' ? req.body.labelEn.trim() : existing.labelEn;
    const descFr =
      typeof req.body?.descFr === 'string' ? req.body.descFr.trim() : existing.descFr;
    const descAr =
      typeof req.body?.descAr === 'string' ? req.body.descAr.trim() : existing.descAr;
    const descEn =
      typeof req.body?.descEn === 'string' ? req.body.descEn.trim() : existing.descEn;

    db.prepare(`
      UPDATE categories
      SET label_fr = ?, label_ar = ?, label_en = ?, desc_fr = ?, desc_ar = ?, desc_en = ?
      WHERE id = ?
    `).run(labelFr, labelAr, labelEn, descFr, descAr, descEn, existing.id);

    res.json({ category: getCategoryById(existing.id), categories: getCategories() });
  });

  // Protected: Delete category
  app.delete('/api/admin/categories/:id', requireAdmin, (req, res) => {
    const id = String(req.params.id);
    const existing = getCategoryById(id);
    if (!existing) {
      res.status(404).json({ error: 'Category not found.' });
      return;
    }

    const inUse = db
      .prepare('SELECT COUNT(*) AS count FROM cakes WHERE category_id = ?')
      .get(id) as { count: number };
    if (inUse.count > 0) {
      res.status(409).json({
        error: 'Cannot delete a category that still contains cake photos. Move or delete those cakes first.',
      });
      return;
    }

    db.prepare('DELETE FROM categories WHERE id = ?').run(id);
    res.json({ categories: getCategories() });
  });

  // Protected: Add new cake with real uploaded image
  app.post('/api/admin/cakes', requireAdmin, (req, res) => {
    const categoryId = String(req.body?.categoryId ?? '').trim();
    if (!getCategoryById(categoryId)) {
      res.status(400).json({ error: 'Valid category is required.' });
      return;
    }

    const imageDataUrl = String(req.body?.imageDataUrl ?? '');
    if (!imageDataUrl) {
      res.status(400).json({ error: 'Cake image file is required.' });
      return;
    }

    let imageUrl = '';
    try {
      imageUrl = saveBase64Image(imageDataUrl);
    } catch (err) {
      res.status(400).json({ error: (err as Error).message });
      return;
    }

    const titleFr = String(req.body?.titleFr ?? '').trim();
    const titleAr = String(req.body?.titleAr ?? '').trim();
    const titleEn = String(req.body?.titleEn ?? '').trim();
    const fallbackTitle = titleFr || titleAr || titleEn || 'Création Sweet Atelier';

    const descFr = String(req.body?.descFr ?? '').trim();
    const descAr = String(req.body?.descAr ?? '').trim();
    const descEn = String(req.body?.descEn ?? '').trim();

    const isHeroFeatured = req.body?.isHeroFeatured ? 1 : 0;
    const isInstagramFeatured = req.body?.isInstagramFeatured === false ? 0 : 1;

    const id = crypto.randomUUID();
    const createdAt = Date.now();

    db.prepare(`
      INSERT INTO cakes (
        id, title_fr, title_ar, title_en, desc_fr, desc_ar, desc_en,
        category_id, image_url, is_hero_featured, is_instagram_featured, sort_order, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      titleFr || fallbackTitle,
      titleAr || fallbackTitle,
      titleEn || fallbackTitle,
      descFr,
      descAr || descFr,
      descEn || descFr,
      categoryId,
      imageUrl,
      isHeroFeatured,
      isInstagramFeatured,
      0,
      createdAt
    );

    res.status(201).json({ cake: getCakeById(id), cakes: getCakes() });
  });

  // Protected: Update cake details and/or replace image
  app.put('/api/admin/cakes/:id', requireAdmin, (req, res) => {
    const existing = getCakeById(String(req.params.id));
    if (!existing) {
      res.status(404).json({ error: 'Cake not found.' });
      return;
    }

    const categoryId =
      typeof req.body?.categoryId === 'string'
        ? req.body.categoryId.trim()
        : existing.categoryId;
    if (!getCategoryById(categoryId)) {
      res.status(400).json({ error: 'Valid category is required.' });
      return;
    }

    let nextImageUrl = existing.imageUrl;
    if (
      typeof req.body?.imageDataUrl === 'string' &&
      req.body.imageDataUrl.startsWith('data:image/')
    ) {
      try {
        nextImageUrl = saveBase64Image(req.body.imageDataUrl);
        deleteUploadedFileIfLocal(existing.imageUrl);
      } catch (err) {
        res.status(400).json({ error: (err as Error).message });
        return;
      }
    }

    const titleFr =
      typeof req.body?.titleFr === 'string' ? req.body.titleFr.trim() : existing.titleFr;
    const titleAr =
      typeof req.body?.titleAr === 'string' ? req.body.titleAr.trim() : existing.titleAr;
    const titleEn =
      typeof req.body?.titleEn === 'string' ? req.body.titleEn.trim() : existing.titleEn;
    const descFr =
      typeof req.body?.descFr === 'string' ? req.body.descFr.trim() : existing.descFr;
    const descAr =
      typeof req.body?.descAr === 'string' ? req.body.descAr.trim() : existing.descAr;
    const descEn =
      typeof req.body?.descEn === 'string' ? req.body.descEn.trim() : existing.descEn;

    const isHeroFeatured =
      typeof req.body?.isHeroFeatured === 'boolean'
        ? req.body.isHeroFeatured
          ? 1
          : 0
        : existing.isHeroFeatured
          ? 1
          : 0;
    const isInstagramFeatured =
      typeof req.body?.isInstagramFeatured === 'boolean'
        ? req.body.isInstagramFeatured
          ? 1
          : 0
        : existing.isInstagramFeatured
          ? 1
          : 0;

    db.prepare(`
      UPDATE cakes
      SET title_fr = ?, title_ar = ?, title_en = ?,
          desc_fr = ?, desc_ar = ?, desc_en = ?,
          category_id = ?, image_url = ?,
          is_hero_featured = ?, is_instagram_featured = ?
      WHERE id = ?
    `).run(
      titleFr,
      titleAr,
      titleEn,
      descFr,
      descAr,
      descEn,
      categoryId,
      nextImageUrl,
      isHeroFeatured,
      isInstagramFeatured,
      existing.id
    );

    res.json({ cake: getCakeById(existing.id), cakes: getCakes() });
  });

  // Protected: Delete cake photo
  app.delete('/api/admin/cakes/:id', requireAdmin, (req, res) => {
    const existing = getCakeById(String(req.params.id));
    if (!existing) {
      res.status(404).json({ error: 'Cake not found.' });
      return;
    }

    db.prepare('DELETE FROM cakes WHERE id = ?').run(existing.id);
    deleteUploadedFileIfLocal(existing.imageUrl);
    res.json({ cakes: getCakes() });
  });

  // Fast healthcheck endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  const httpServer = http.createServer(app);

  // Bind port 3000 immediately so platform healthchecks succeed without waiting for Vite cold-start
  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Sweet Atelier Agadir server running on port ${PORT}`);
  });

  // Frontend Vite middleware in dev / static files in production
  if (!IS_PRODUCTION) {
    const viteReady = createViteServer({
      server: {
        middlewareMode: true,
        ws: { server: httpServer },
      },
      appType: 'spa',
    });

    app.use((req, res, next) => {
      viteReady
        .then((vite) => vite.middlewares(req, res, next))
        .catch(next);
    });
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
