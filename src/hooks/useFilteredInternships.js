import { useMemo } from 'react';

export const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'stipend-desc', label: 'Stipend: High to Low' },
  { value: 'duration-asc', label: 'Duration: Short to Long' },
];

export const DEFAULT_FILTERS = {
  profiles: [],
  locations: [],
  maxDurationMonths: 12,
  minStipend: 0,
  workFromHome: false,
  partTime: false,
  keyword: '',
};

function matchesFilters(item, f) {
  if (f.profiles.length > 0 && !f.profiles.includes(item.profileName)) return false;
  if (f.locations.length > 0) {
    const hit = item.locations.some((loc) => f.locations.includes(loc));
    if (!hit) return false;
  }
  if (item.durationMonths > f.maxDurationMonths) return false;
  if (item.stipendMin < f.minStipend) return false;
  if (f.workFromHome && !item.workFromHome) return false;
  if (f.partTime && !item.partTime) return false;
  if (f.keyword.trim()) {
    const kw = f.keyword.trim().toLowerCase();
    const hay = `${item.title} ${item.companyName} ${item.profileName}`.toLowerCase();
    if (!hay.includes(kw)) return false;
  }
  return true;
}

function sortItems(items, sort) {
  if (sort === 'stipend-desc') {
    return [...items].sort((a, b) => b.stipendMin - a.stipendMin);
  }
  if (sort === 'duration-asc') {
    return [...items].sort((a, b) => a.durationMonths - b.durationMonths);
  }
  return items;
}

/**
 * Memoized filter + sort pipeline. Pure function over inputs.
 */
export function useFilteredInternships(items, filters, sort) {
  return useMemo(() => {
    const filtered = items.filter((item) => matchesFilters(item, filters));
    return sortItems(filtered, sort);
  }, [items, filters, sort]);
}
