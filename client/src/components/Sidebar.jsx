import { NavLink } from 'react-router-dom';

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-sm font-semibold text-white">
        CT
      </span>
      <span>
        <span className="block text-sm font-semibold tracking-tight text-ink">CareerTrack</span>
        <span className="block text-xs text-muted">Placement tracker</span>
      </span>
    </div>
  );
}

function Item({ to, end, children }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
          isActive ? 'bg-[#eef3f8] text-ink' : 'text-muted hover:bg-canvas hover:text-ink'
        }`
      }
    >
      {children}
    </NavLink>
  );
}

function OverviewIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="1.5" y="1.5" width="5.5" height="5.5" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
      <rect x="9" y="1.5" width="5.5" height="5.5" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
      <rect x="1.5" y="9" width="5.5" height="5.5" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
      <rect x="9" y="9" width="5.5" height="5.5" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function ListIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M5 4h8.5M5 8h8.5M5 12h8.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="2.25" cy="4" r="0.9" fill="currentColor" />
      <circle cx="2.25" cy="8" r="0.9" fill="currentColor" />
      <circle cx="2.25" cy="12" r="0.9" fill="currentColor" />
    </svg>
  );
}

export default function Sidebar() {
  return (
    <>
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-line bg-white px-4 py-5 md:flex">
        <Brand />
        <nav className="mt-8 flex flex-col gap-1" aria-label="Primary">
          <Item to="/" end>
            <OverviewIcon />
            Overview
          </Item>
          <Item to="/applications">
            <ListIcon />
            Applications
          </Item>
        </nav>
        <p className="mt-auto px-3 text-xs leading-5 text-muted">
          Keep every company, interview, and outcome in one place.
        </p>
      </aside>

      <div className="flex items-center justify-between gap-3 border-b border-line bg-white px-4 py-3 md:hidden">
        <Brand />
        <nav className="flex gap-1" aria-label="Primary">
          <Item to="/" end>Overview</Item>
          <Item to="/applications">Applications</Item>
        </nav>
      </div>
    </>
  );
}
