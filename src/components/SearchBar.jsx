import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function SearchBar({ value, onChange, placeholder = 'Search by title or company' }) {
  const [local, setLocal] = useState(value);

  useEffect(() => {
    setLocal(value);
  }, [value]);

  useEffect(() => {
    const t = setTimeout(() => {
      if (local !== value) onChange(local);
    }, 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [local]);

  return (
    <label className="flex items-center gap-2 bg-white border border-gray-300 rounded-md px-3 py-2 focus-within:ring-2 focus-within:ring-brand/30 focus-within:border-brand">
      <Search size={18} className="text-ink-subtle shrink-0" />
      <input
        type="text"
        className="flex-1 outline-none text-sm placeholder:text-ink-subtle bg-transparent"
        placeholder={placeholder}
        value={local}
        onChange={(e) => setLocal(e.target.value)}
      />
    </label>
  );
}
