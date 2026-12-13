import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import type { CakeItem, CategoryItem, PublicSitePayload, SiteSettings } from '../src/types.ts';
import { DEFAULT_CATEGORIES, DEFAULT_SITE_SETTINGS } from './defaults.ts';

export const DATA_DIR = path.resolve(process.cwd(), 'data');
export const UPLOADS_DIR = path.resolve(DATA_DIR, 'uploads');
const DB_PATH = path.resolve(DATA_DIR, 'sweet-atelier.db');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

export const db = new DatabaseSync(DB_PATH);

db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS admin_auth (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    password_hash TEXT NOT NULL,
    updated_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS admin_sessions (
    token_hash TEXT PRIMARY KEY,
    expires_at INTEGER NOT NULL,
    created_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS site_settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS categories (
    id TEXT PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    label_fr TEXT NOT NULL,
    label_ar TEXT NOT NULL,
    label_en TEXT NOT NULL,
    desc_fr TEXT NOT NULL,
    desc_ar TEXT NOT NULL,
    desc_en TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS cakes (
    id TEXT PRIMARY KEY,
    title_fr TEXT NOT NULL,
    title_ar TEXT NOT NULL,
    title_en TEXT NOT NULL,
    desc_fr TEXT NOT NULL,
    desc_ar TEXT NOT NULL,
    desc_en TEXT NOT NULL,
    category_id TEXT NOT NULL,
    image_url TEXT NOT NULL,
    is_hero_featured INTEGER NOT NULL DEFAULT 0,
    is_instagram_featured INTEGER NOT NULL DEFAULT 1,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON UPDATE CASCADE
  );
`);

function seedDefaults() {
  const upsertSetting = db.prepare(
    'INSERT OR IGNORE INTO site_settings (key, value) VALUES (?, ?)'
  );
  for (const [key, value] of Object.entries(DEFAULT_SITE_SETTINGS)) {
    upsertSetting.run(key, String(value));
  }

  const countRow = db.prepare('SELECT COUNT(*) AS count FROM categories').get() as {
    count: number;
  };
  if (countRow.count === 0) {
    const insertCat = db.prepare(`
      INSERT INTO categories (
        id, slug, label_fr, label_ar, label_en, desc_fr, desc_ar, desc_en, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const cat of DEFAULT_CATEGORIES) {
      insertCat.run(
        cat.id,
        cat.slug,
        cat.labelFr,
        cat.labelAr,
        cat.labelEn,
        cat.descFr,
        cat.descAr,
        cat.descEn,
        cat.sortOrder
      );
    }
  }
}

seedDefaults();

export function getSiteSettings(): SiteSettings {
  const rows = db.prepare('SELECT key, value FROM site_settings').all() as Array<{
    key: string;
    value: string;
  }>;
  const merged: Record<string, string> = { ...DEFAULT_SITE_SETTINGS };
  for (const row of rows) {
    if (row.key in merged) {
      merged[row.key] = row.value;
    }
  }
  return merged as unknown as SiteSettings;
}

export function updateSiteSettings(patch: Partial<SiteSettings>): SiteSettings {
  const allowedKeys = new Set(Object.keys(DEFAULT_SITE_SETTINGS));
  const upsert = db.prepare(`
    INSERT INTO site_settings (key, value) VALUES (?, ?)
    ON CONFLICT(key) DO UPDATE SET value = excluded.value
  `);

  db.exec('BEGIN');
  try {
    for (const [key, value] of Object.entries(patch)) {
      if (allowedKeys.has(key) && typeof value === 'string') {
        upsert.run(key, value);
      }
    }
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }

  return getSiteSettings();
}

interface RawCategoryRow {
  id: string;
  slug: string;
  label_fr: string;
  label_ar: string;
  label_en: string;
  desc_fr: string;
  desc_ar: string;
  desc_en: string;
  sort_order: number;
}

function mapCategory(row: RawCategoryRow): CategoryItem {
  return {
    id: row.id,
    slug: row.slug,
    labelFr: row.label_fr,
    labelAr: row.label_ar,
    labelEn: row.label_en,
    descFr: row.desc_fr,
    descAr: row.desc_ar,
    descEn: row.desc_en,
    sortOrder: row.sort_order,
  };
}

export function getCategories(): CategoryItem[] {
  const rows = db
    .prepare('SELECT * FROM categories ORDER BY sort_order ASC, label_fr ASC')
    .all() as unknown as RawCategoryRow[];
  return rows.map(mapCategory);
}

export function getCategoryById(id: string): CategoryItem | null {
  const row = db.prepare('SELECT * FROM categories WHERE id = ?').get(id) as
    | RawCategoryRow
    | undefined;
  return row ? mapCategory(row) : null;
}

interface RawCakeRow {
  id: string;
  title_fr: string;
  title_ar: string;
  title_en: string;
  desc_fr: string;
  desc_ar: string;
  desc_en: string;
  category_id: string;
  image_url: string;
  is_hero_featured: number;
  is_instagram_featured: number;
  sort_order: number;
  created_at: number;
}

function mapCake(row: RawCakeRow): CakeItem {
  return {
    id: row.id,
    titleFr: row.title_fr,
    titleAr: row.title_ar,
    titleEn: row.title_en,
    descFr: row.desc_fr,
    descAr: row.desc_ar,
    descEn: row.desc_en,
    categoryId: row.category_id,
    imageUrl: row.image_url,
    isHeroFeatured: Boolean(row.is_hero_featured),
    isInstagramFeatured: Boolean(row.is_instagram_featured),
    sortOrder: row.sort_order,
    createdAt: row.created_at,
  };
}

export function getCakes(): CakeItem[] {
  const rows = db
    .prepare('SELECT * FROM cakes ORDER BY sort_order ASC, created_at DESC')
    .all() as unknown as RawCakeRow[];
  return rows.map(mapCake);
}

export function getCakeById(id: string): CakeItem | null {
  const row = db.prepare('SELECT * FROM cakes WHERE id = ?').get(id) as
    | RawCakeRow
    | undefined;
  return row ? mapCake(row) : null;
}

export function getPublicSitePayload(): PublicSitePayload {
  return {
    settings: getSiteSettings(),
    categories: getCategories(),
    cakes: getCakes(),
  };
}
