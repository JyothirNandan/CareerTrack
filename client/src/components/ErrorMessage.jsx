export default function ErrorMessage({ message, onRetry }) {
  if (!message) return null;

  return (
    <div className="rounded-2xl border border-[#f3c7c3] bg-[#fdecec] px-4 py-4 text-sm text-[#912018]" role="alert">
      <p className="font-medium">Something needs attention</p>
      <p className="mt-1">{message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="btn-secondary mt-3 bg-white">
          Try again
        </button>
      )}
    </div>
  );
}
