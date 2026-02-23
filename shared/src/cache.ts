import NodeCache from 'node-cache';

const cache = new NodeCache({ useClones: false });

export async function cachedFetch<T>(
  key: string,
  ttlSeconds: number,
  fetcher: () => Promise<T>
): Promise<T> {
  const cached = cache.get<T>(key);
  if (cached !== undefined) return cached;
  const data = await fetcher();
  cache.set(key, data, ttlSeconds);
  return data;
}
