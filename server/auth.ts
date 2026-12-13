import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { db } from './db.ts';

const SESSION_TTL_MS = 24 * 60 * 60 * 1000;
const AUTH_WINDOW_MS = 15 * 60 * 1000;
const MAX_AUTH_ATTEMPTS = 15;

interface RateEntry {
  count: number;
  resetAt: number;
}

const rateBuckets = new Map<string, RateEntry>();

export function checkAuthRateLimit(req: Request, res: Response, next: NextFunction): void {
  const key = req.ip || 'unknown';
  const now = Date.now();
  const entry = rateBuckets.get(key);

  if (!entry || now > entry.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + AUTH_WINDOW_MS });
    next();
    return;
  }

  if (entry.count >= MAX_AUTH_ATTEMPTS) {
    res.status(429).json({
      error: 'Too many authentication attempts. Please try again later.',
    });
    return;
  }

  entry.count += 1;
  next();
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPasswordHash(password: string, stored: string): boolean {
  const parts = stored.split(':');
  if (parts.length !== 2) return false;
  const [salt, originalHex] = parts;
  if (!salt || !originalHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const original = Buffer.from(originalHex, 'hex');
  if (derived.length !== original.length) return false;
  return crypto.timingSafeEqual(derived, original);
}

function timingSafeCompareStrings(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export function getEnvAdminPassword(): string | null {
  const val = process.env.ADMIN_PASSWORD;
  if (typeof val === 'string' && val.trim().length > 0) {
    return val;
  }
  return null;
}

export function getStoredAdminHash(): string | null {
  const row = db
    .prepare('SELECT password_hash FROM admin_auth WHERE id = 1')
    .get() as { password_hash: string } | undefined;
  return row ? row.password_hash : null;
}

export function isSetupNeeded(): boolean {
  if (getEnvAdminPassword()) return false;
  return !getStoredAdminHash();
}

export function setAdminPasswordHash(password: string): boolean {
  const hash = hashPassword(password);
  const result = db
    .prepare(
      'INSERT OR IGNORE INTO admin_auth (id, password_hash, updated_at) VALUES (1, ?, ?)'
    )
    .run(hash, Date.now());
  return result.changes > 0;
}

export function updateAdminPasswordHash(password: string): void {
  const hash = hashPassword(password);
  db.prepare(
    `INSERT INTO admin_auth (id, password_hash, updated_at) VALUES (1, ?, ?)
     ON CONFLICT(id) DO UPDATE SET password_hash = excluded.password_hash, updated_at = excluded.updated_at`
  ).run(hash, Date.now());
}

export function verifyAdminPassword(candidate: string): boolean {
  const envPass = getEnvAdminPassword();
  if (envPass !== null) {
    return timingSafeCompareStrings(candidate, envPass);
  }
  const storedHash = getStoredAdminHash();
  if (!storedHash) return false;
  return verifyPasswordHash(candidate, storedHash);
}

function hashSessionToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

export function createAdminSession(): { token: string; expiresAt: number } {
  const now = Date.now();
  db.prepare('DELETE FROM admin_sessions WHERE expires_at < ?').run(now);

  const token = crypto.randomBytes(32).toString('hex');
  const tokenHash = hashSessionToken(token);
  const expiresAt = now + SESSION_TTL_MS;

  db.prepare(
    'INSERT INTO admin_sessions (token_hash, expires_at, created_at) VALUES (?, ?, ?)'
  ).run(tokenHash, expiresAt, now);

  return { token, expiresAt };
}

export function verifyBearerToken(authHeader: string | undefined): boolean {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return false;
  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) return false;

  const tokenHash = hashSessionToken(token);
  const row = db
    .prepare('SELECT expires_at FROM admin_sessions WHERE token_hash = ?')
    .get(tokenHash) as { expires_at: number } | undefined;

  if (!row) return false;
  if (Date.now() > row.expires_at) {
    db.prepare('DELETE FROM admin_sessions WHERE token_hash = ?').run(tokenHash);
    return false;
  }
  return true;
}

export function revokeSessionToken(authHeader: string | undefined): void {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return;
  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) return;
  const tokenHash = hashSessionToken(token);
  db.prepare('DELETE FROM admin_sessions WHERE token_hash = ?').run(tokenHash);
}

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  if (!verifyBearerToken(req.headers.authorization)) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }
  next();
}
