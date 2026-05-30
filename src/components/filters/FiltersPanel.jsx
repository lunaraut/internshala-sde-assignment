import { useMemo } from 'react';
import MultiSelectFilter from './MultiSelectFilter';
import RangeFilter from './RangeFilter';
import ToggleFilter from './ToggleFilter';
import { DEFAULT_FILTERS } from '../../hooks/useFilteredInternships';

function uniqueSorted(values) {
  return Array.from(new Set(values)).filter(Boolean).sort((a, b) => a.localeCompare(b));
}

function formatMonths(n) {
  return n === 1 ? '1 month' : `${n} months`;
}
function formatRupees(n) {
  if (n === 0) return '\u20B9 0';
  return `\u20B9 ${n.toLocaleString('en-IN')}`;
}

export default function FiltersPanel({ items, filters, onChange }) {
  const profileOptions = useMemo(
    () => uniqueSorted(items.map((i) => i.profileName)),
    [items],
  );
  const locationOptions = useMemo(
    () => uniqueSorted(items.flatMap((i) => i.locations)),
    [items],
  );

  function update(patch) {
    onChange({ ...filters, ...patch });
  }

  const hasActive =
    filters.profiles.length > 0 ||
    filters.locations.length > 0 ||
    filters.maxDurationMonths !== DEFAULT_FILTERS.maxDurationMonths ||
    filters.minStipend !== DEFAULT_FILTERS.minStipend ||
    filters.workFromHome ||
    filters.partTime ||
    filters.keyword.trim() !== '';

  return (
    <aside className="bg-white border border-gray-200 rounded-lg p-4 space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-ink">Filters</h2>
        {hasActive && (
          <button
            type="button"
            onClick={() => onChange({ ...DEFAULT_FILTERS })}
            className="text-xs text-brand hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      <MultiSelectFilter
        label="Profile"
        options={profileOptions}
        selected={filters.profiles}
        onChange={(v) => update({ profiles: v })}
        placeholder="e.g. Web Development"
      />

      <MultiSelectFilter
        label="Location"
        options={locationOptions}
        selected={filters.locations}
        onChange={(v) => update({ locations: v })}
        placeholder="e.g. Delhi"
      />

      <div className="space-y-3 pt-1 border-t border-gray-100">
        <ToggleFilter
          label="Work from home"
          checked={filters.workFromHome}
          onChange={(v) => update({ workFromHome: v })}
        />
        <ToggleFilter
          label="Part-time"
          checked={filters.partTime}
          onChange={(v) => update({ partTime: v })}
        />
      </div>

      <div className="pt-1 border-t border-gray-100">
        <RangeFilter
          label="Max duration"
          value={filters.maxDurationMonths}
          onChange={(v) => update({ maxDurationMonths: v })}
          min={1}
          max={12}
          formatValue={formatMonths}
        />
      </div>

      <RangeFilter
        label="Min monthly stipend"
        value={filters.minStipend}
        onChange={(v) => update({ minStipend: v })}
        min={0}
        max={50000}
        step={1000}
        formatValue={formatRupees}
      />
    </aside>
  );
}
