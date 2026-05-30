export default function ToggleFilter({ label, checked, onChange }) {
  return (
    <label className="flex items-center justify-between gap-3 cursor-pointer select-none">
      <span className="text-sm text-ink">{label}</span>
      <span
        className={`relative inline-flex h-5 w-9 items-center rounded-full transition ${
          checked ? 'bg-brand' : 'bg-gray-300'
        }`}
      >
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
        />
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition ${
            checked ? 'translate-x-4' : 'translate-x-1'
          }`}
        />
      </span>
    </label>
  );
}
