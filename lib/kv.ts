import type { WeddingData } from './config';

export function restEnv(): { url: string; token: string } | null {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url: url.replace(/\/$/, ''), token } : null;
}

export async function rest(cmd: (string | number)[]): Promise<string | null> {
  const env = restEnv();
  if (!env) throw new Error('no-kv');
  const res = await fetch(env.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(cmd),
    cache: 'no-store'
  });
  if (!res.ok) throw new Error(`kv-${res.status}`);
  const j = await res.json();
  return j?.result ?? null;
}

export async function kvGetInvite(slug: string): Promise<WeddingData | null> {
  if (!/^[a-z0-9-]{1,60}$/.test(slug)) return null;
  try {
    const raw = await rest(['GET', `inv:${slug}`]);
    if (!raw) return null;
    const d = JSON.parse(raw) as WeddingData;
    return d && (d.groom || d.bride) ? d : null;
  } catch {
    return null;
  }
}
