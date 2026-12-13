import type {
  AuthStatusPayload,
  CakeItem,
  CategoryItem,
  PublicSitePayload,
  SiteSettings,
} from '../types';

async function parseJsonResponse<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message =
      typeof (data as { error?: string }).error === 'string'
        ? (data as { error: string }).error
        : `Request failed (${res.status})`;
    throw new Error(message);
  }
  return data as T;
}

function authHeaders(token: string): HeadersInit {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

export async function fetchPublicSite(): Promise<PublicSitePayload> {
  const res = await fetch('/api/site', { cache: 'no-store' });
  return parseJsonResponse<PublicSitePayload>(res);
}

export async function fetchAuthStatus(token: string | null): Promise<AuthStatusPayload> {
  const headers: HeadersInit = token ? { Authorization: `Bearer ${token}` } : {};
  const res = await fetch('/api/auth/status', { headers, cache: 'no-store' });
  return parseJsonResponse<AuthStatusPayload>(res);
}

export async function setupInitialPassword(
  password: string
): Promise<{ token: string; expiresAt: number }> {
  const res = await fetch('/api/auth/setup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });
  return parseJsonResponse<{ token: string; expiresAt: number }>(res);
}

export async function loginAdmin(
  password: string
): Promise<{ token: string; expiresAt: number }> {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });
  return parseJsonResponse<{ token: string; expiresAt: number }>(res);
}

export async function logoutAdmin(token: string): Promise<void> {
  await fetch('/api/auth/logout', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  }).catch(() => {});
}

export async function changeAdminPassword(
  token: string,
  currentPassword: string,
  newPassword: string
): Promise<void> {
  const res = await fetch('/api/auth/change-password', {
    method: 'POST',
    headers: authHeaders(token),
    body: JSON.stringify({ currentPassword, newPassword }),
  });
  await parseJsonResponse<{ ok: boolean }>(res);
}

export async function saveAdminSettings(
  token: string,
  payload: Partial<SiteSettings> & { logoDataUrl?: string; removeLogo?: boolean }
): Promise<{ settings: SiteSettings }> {
  const res = await fetch('/api/admin/settings', {
    method: 'PUT',
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });
  return parseJsonResponse<{ settings: SiteSettings }>(res);
}

export async function createAdminCategory(
  token: string,
  payload: Omit<CategoryItem, 'id' | 'slug' | 'sortOrder'>
): Promise<{ category: CategoryItem; categories: CategoryItem[] }> {
  const res = await fetch('/api/admin/categories', {
    method: 'POST',
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });
  return parseJsonResponse<{ category: CategoryItem; categories: CategoryItem[] }>(res);
}

export async function updateAdminCategory(
  token: string,
  id: string,
  payload: Partial<Omit<CategoryItem, 'id' | 'slug' | 'sortOrder'>>
): Promise<{ category: CategoryItem; categories: CategoryItem[] }> {
  const res = await fetch(`/api/admin/categories/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });
  return parseJsonResponse<{ category: CategoryItem; categories: CategoryItem[] }>(res);
}

export async function deleteAdminCategory(
  token: string,
  id: string
): Promise<{ categories: CategoryItem[] }> {
  const res = await fetch(`/api/admin/categories/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: authHeaders(token),
  });
  return parseJsonResponse<{ categories: CategoryItem[] }>(res);
}

export async function createAdminCake(
  token: string,
  payload: {
    titleFr: string;
    titleAr: string;
    titleEn: string;
    descFr: string;
    descAr: string;
    descEn: string;
    categoryId: string;
    imageDataUrl: string;
    isHeroFeatured: boolean;
    isInstagramFeatured: boolean;
  }
): Promise<{ cake: CakeItem; cakes: CakeItem[] }> {
  const res = await fetch('/api/admin/cakes', {
    method: 'POST',
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });
  return parseJsonResponse<{ cake: CakeItem; cakes: CakeItem[] }>(res);
}

export async function updateAdminCake(
  token: string,
  id: string,
  payload: Partial<{
    titleFr: string;
    titleAr: string;
    titleEn: string;
    descFr: string;
    descAr: string;
    descEn: string;
    categoryId: string;
    imageDataUrl: string;
    isHeroFeatured: boolean;
    isInstagramFeatured: boolean;
  }>
): Promise<{ cake: CakeItem; cakes: CakeItem[] }> {
  const res = await fetch(`/api/admin/cakes/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });
  return parseJsonResponse<{ cake: CakeItem; cakes: CakeItem[] }>(res);
}

export async function deleteAdminCake(
  token: string,
  id: string
): Promise<{ cakes: CakeItem[] }> {
  const res = await fetch(`/api/admin/cakes/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: authHeaders(token),
  });
  return parseJsonResponse<{ cakes: CakeItem[] }>(res);
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Invalid file data'));
      }
    };
    reader.onerror = () => reject(reader.error ?? new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}
