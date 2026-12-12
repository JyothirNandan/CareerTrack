import { Link, useLocation } from 'react-router-dom';

function pageMeta(pathname) {
  if (pathname === '/') {
    return { title: 'Overview', subtitle: 'Track applications, interviews, and outcomes.' };
  }
  if (pathname === '/applications') {
    return { title: 'Applications', subtitle: 'Search, filter, and update every record.' };
  }
  if (pathname === '/applications/new') {
    return { title: 'New application', subtitle: 'Add a company and role you applied to.' };
  }
  if (pathname.endsWith('/edit')) {
    return { title: 'Edit application', subtitle: 'Update the details, then save.' };
  }
  if (pathname.startsWith('/applications/')) {
    return { title: 'Application details', subtitle: 'Review the record and update its status.' };
  }
  return { title: 'Page not found', subtitle: 'That address is not part of CareerTrack.' };
}

export default function Navbar() {
  const { pathname } = useLocation();
  const { title, subtitle } = pageMeta(pathname);
  const showCreate = pathname !== '/applications/new';

  return (
    <header className="flex flex-col gap-4 border-b border-line bg-white/90 px-4 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between md:px-8">
      <div>
        <h1 className="text-lg font-semibold tracking-tight text-ink">{title}</h1>
        <p className="text-sm text-muted">{subtitle}</p>
      </div>
      {showCreate && (
        <Link to="/applications/new" className="btn-primary">
          New application
        </Link>
      )}
    </header>
  );
}
