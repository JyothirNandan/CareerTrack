import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="rounded-2xl border border-dashed border-[#d9dee7] bg-white px-6 py-16 text-center">
      <p className="text-base font-semibold text-ink">This page does not exist</p>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
        The link may be outdated. Head back to the overview to continue tracking applications.
      </p>
      <Link to="/" className="btn-primary mt-5">Go to overview</Link>
    </div>
  );
}
