export default function SearchBar({ value, onChange }) {
  return (
    <label className="relative block min-w-0 flex-1">
      <span className="sr-only">Search by company name or job role</span>
      <svg
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#98a2b3]"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="7" cy="7" r="4.25" stroke="currentColor" strokeWidth="1.4" />
        <path d="M10.5 10.5 14 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search company or role"
        className="field pl-9"
      />
    </label>
  );
}
