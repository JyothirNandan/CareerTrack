import { useState } from 'react';
import { Link } from 'react-router-dom';
import { STATUSES } from '../constants';
import { formatDate, formatDateTime } from '../utils/format';
import ErrorMessage from './ErrorMessage';
import StatusBadge from './StatusBadge';

function Row({ label, children }) {
  return (
    <div className="grid gap-1 border-b border-line py-3 sm:grid-cols-[180px_1fr] sm:gap-4">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="text-sm text-ink">{children}</dd>
    </div>
  );
}

export default function ApplicationDetails({ application, onUpdateStatus, onAskDelete, saving, statusError }) {
  const [status, setStatus] = useState(application.status);

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
      <section className="rounded-2xl border border-line bg-white px-5 py-2 shadow-card md:px-6">
        <div className="flex items-start justify-between gap-3 border-b border-line py-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted">{application.jobType}</p>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-ink">{application.jobRole}</h2>
            <p className="mt-1 text-sm text-muted">{application.companyName}</p>
          </div>
          <StatusBadge status={application.status} />
        </div>
        <dl>
          <Row label="Location">{application.location}</Row>
          <Row label="Application date">{formatDate(application.applicationDate)}</Row>
          <Row label="Status">{application.status}</Row>
          <Row label="Job description">
            <p className="whitespace-pre-wrap leading-6">{application.description || 'No description added.'}</p>
          </Row>
          <Row label="Notes">
            <p className="whitespace-pre-wrap leading-6">{application.notes || 'No notes added.'}</p>
          </Row>
          <Row label="Created">{formatDateTime(application.createdAt)}</Row>
          <Row label="Last updated">{formatDateTime(application.updatedAt)}</Row>
        </dl>
      </section>

      <aside className="h-fit rounded-2xl border border-line bg-white p-5 shadow-card">
        <h3 className="text-sm font-semibold text-ink">Update status</h3>
        <p className="mt-1 text-sm leading-6 text-muted">Move this application as the process changes.</p>
        <form
          className="mt-4"
          onSubmit={(event) => {
            event.preventDefault();
            onUpdateStatus(status);
          }}
        >
          <label className="label" htmlFor="detail-status">Application status</label>
          <select id="detail-status" className="field" value={status} onChange={(event) => setStatus(event.target.value)}>
            {STATUSES.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          {statusError && <div className="mt-3"><ErrorMessage message={statusError} /></div>}
          <button type="submit" className="btn-primary mt-4 w-full" disabled={saving || status === application.status}>
            {saving ? 'Updating...' : 'Update status'}
          </button>
        </form>
        <div className="mt-4 grid gap-2">
          <Link to={`/applications/${application._id}/edit`} className="btn-secondary w-full">Edit details</Link>
          <button type="button" className="btn-danger w-full" onClick={onAskDelete}>Delete application</button>
        </div>
      </aside>
    </div>
  );
}
