import { Link } from 'react-router-dom';
import { formatDate } from '../utils/format';
import StatusBadge from './StatusBadge';

function EmptyState({ title, body, action }) {
  return (
    <div className="rounded-2xl border border-dashed border-[#d9dee7] bg-white px-6 py-14 text-center">
      <p className="text-base font-semibold text-ink">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">{body}</p>
      {action}
    </div>
  );
}

export default function ApplicationTable({
  applications,
  onDelete,
  emptyTitle = 'No applications yet',
  emptyBody = 'When you add a job application, it will show up in this list.',
  emptyAction = null,
}) {
  if (!applications.length) {
    return <EmptyState title={emptyTitle} body={emptyBody} action={emptyAction} />;
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
      <div className="hidden grid-cols-[1.3fr_1.2fr_0.8fr_0.9fr_0.8fr_0.7fr_auto] gap-3 border-b border-line px-4 py-3 text-xs font-medium uppercase tracking-wide text-muted md:grid">
        <span>Company</span>
        <span>Role</span>
        <span>Type</span>
        <span>Location</span>
        <span>Applied</span>
        <span>Status</span>
        <span className="text-right">Actions</span>
      </div>
      <ul>
        {applications.map((application) => (
          <li key={application._id} className="border-b border-line px-4 py-4 last:border-b-0">
            <div className="grid gap-3 md:grid-cols-[1.3fr_1.2fr_0.8fr_0.9fr_0.8fr_0.7fr_auto] md:items-center">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted md:hidden">Company</p>
                <p className="font-medium text-ink">{application.companyName}</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted md:hidden">Role</p>
                <p className="text-sm text-ink">{application.jobRole}</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted md:hidden">Type</p>
                <p className="text-sm text-ink">{application.jobType}</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted md:hidden">Location</p>
                <p className="text-sm text-ink">{application.location}</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted md:hidden">Applied</p>
                <p className="text-sm text-ink">{formatDate(application.applicationDate)}</p>
              </div>
              <div>
                <StatusBadge status={application.status} />
              </div>
              <div className="flex flex-wrap gap-1 md:justify-end">
                <Link to={`/applications/${application._id}`} className="btn-ghost">View</Link>
                <Link to={`/applications/${application._id}/edit`} className="btn-ghost">Edit</Link>
                <button type="button" className="btn-ghost text-[#b42318] hover:text-[#912018]" onClick={() => onDelete(application)}>
                  Delete
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
