import { SORT_OPTIONS } from '../hooks/useFilteredInternships';

export default function SortDropdown({ value, onChange }) {
  return (
    <label className="inline-flex items-center gap-2 text-sm text-ink-muted">
      Sort by
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="border border-gray-300 rounded-md px-2 py-1.5 bg-white text-ink focus:outline-none focus:ring-2 focus:ring-brand/30"
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
