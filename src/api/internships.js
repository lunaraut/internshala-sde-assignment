import { normalizeInternships } from '../utils/normalize';

const LIVE_API = 'https://internshala.com/hiring/search';
const MOCK_URL = `${import.meta.env.BASE_URL}mock-internships.json`;

async function fetchLive() {
  const res = await fetch(LIVE_API, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) throw new Error(`Live API responded ${res.status}`);
  const json = await res.json();
  return normalizeInternships(json);
}

async function fetchMock() {
  const res = await fetch(MOCK_URL);
  if (!res.ok) throw new Error('Mock data unavailable');
  const json = await res.json();
  return normalizeInternships(json);
}

/**
 * Fetch internships. Tries the live Internshala endpoint first;
 * on any failure (CORS, network, non-200) falls back to bundled mock data.
 * Returns `{ items, source }` where source is 'live' | 'mock'.
 */
export async function fetchInternships() {
  try {
    const items = await fetchLive();
    if (items.length === 0) throw new Error('Empty live response');
    return { items, source: 'live' };
  } catch {
    const items = await fetchMock();
    return { items, source: 'mock' };
  }
}
