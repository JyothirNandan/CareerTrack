const styles = {
  Applied: 'bg-[#e8f0fe] text-[#1d4ed8]',
  Interview: 'bg-[#fff1e6] text-[#c2410c]',
  Selected: 'bg-[#e7f6ec] text-[#157a3a]',
  Rejected: 'bg-[#fdecec] text-[#b42318]',
};

export default function StatusBadge({ status }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${styles[status] || 'bg-canvas text-muted'}`}>
      {status}
    </span>
  );
}
