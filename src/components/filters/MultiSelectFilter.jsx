import { ChevronDown, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';

/**
 * Searchable multi-select with chips for selected values.
 */
export default function MultiSelectFilter({ label, options, selected, onChange, placeholder = 'Search...' }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = q ? options.filter((o) => o.toLowerCase().includes(q)) : options;
    return base.slice(0, 60);
  }, [options, query]);

  function toggle(value) {
    if (selected.includes(value)) onChange(selected.filter((v) => v !== value));
    else onChange([...selected, value]);
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-ink">{label}</p>
        {selected.length > 0 && (
          <button
            type="button"
            className="text-xs text-brand hover:underline"
            onClick={() => onChange([])}
          >
            Clear
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-2 bg-white border border-gray-300 rounded-md px-3 py-2 text-sm text-ink hover:border-brand"
      >
        <span className="text-ink-muted truncate">
          {selected.length === 0 ? placeholder : `${selected.length} selected`}
        </span>
        <ChevronDown size={16} className={`transition ${open ? 'rotate-180' : ''}`} />
      </button>

      {selected.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {selected.map((v) => (
            <span
              key={v}
              className="inline-flex items-center gap-1 bg-brand-light text-brand-dark text-xs px-2 py-0.5 rounded-full"
            >
              {v}
              <button
                type="button"
                onClick={() => toggle(v)}
                aria-label={`Remove ${v}`}
                className="hover:text-brand"
              >
                <X size={12} />
              </button>
            </span>
          ))}
        </div>
      )}

      {open && (
        <div className="border border-gray-200 rounded-md bg-white shadow-sm">
          <div className="flex items-center gap-2 px-2 py-1.5 border-b border-gray-100">
            <Search size={14} className="text-ink-subtle" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="flex-1 text-sm outline-none bg-transparent"
            />
          </div>
          <ul className="max-h-48 overflow-y-auto scrollbar-thin py-1">
            {filtered.length === 0 && (
              <li className="px-3 py-2 text-xs text-ink-subtle">No matches</li>
            )}
            {filtered.map((opt) => {
              const checked = selected.includes(opt);
              return (
                <li key={opt}>
                  <label className="flex items-center gap-2 px-3 py-1.5 text-sm hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggle(opt)}
                      className="accent-brand"
                    />
                    <span className="truncate">{opt}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
