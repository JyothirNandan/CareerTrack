import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import ApplicationTable from '../components/ApplicationTable';
import ConfirmDialog from '../components/ConfirmDialog';
import ErrorMessage from '../components/ErrorMessage';
import Loading from '../components/Loading';
import SearchBar from '../components/SearchBar';
import { STATUSES } from '../constants';
import { deleteApplication, getApplications } from '../services/applicationService';
import { getErrorMessage } from '../services/api';

export default function ApplicationsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState(location.state?.notice || '');
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (location.state?.notice) {
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location, navigate]);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError('');
        const data = await getApplications({ search, status, signal: controller.signal });
        if (!controller.signal.aborted) setApplications(data);
      } catch (err) {
        if (controller.signal.aborted || err?.code === 'ERR_CANCELED') return;
        setError(getErrorMessage(err));
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 250);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search, status]);

  async function confirmDelete() {
    if (!pendingDelete) return;
    try {
      setDeleting(true);
      await deleteApplication(pendingDelete._id);
      setApplications((current) => current.filter((item) => item._id !== pendingDelete._id));
      setNotice('Application deleted.');
      setPendingDelete(null);
    } catch (err) {
      setError(getErrorMessage(err));
      setPendingDelete(null);
    } finally {
      setDeleting(false);
    }
  }

  const hasFilters = search.trim() || status;
  const emptyTitle = hasFilters ? 'No matching applications' : 'No applications yet';
  const emptyBody = hasFilters
    ? 'Try a different company, role, or status.'
    : 'Add an application to start your placement tracker.';

  return (
    <div className="space-y-4">
      {notice && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#c9ead4] bg-[#e7f6ec] px-4 py-3 text-sm text-[#157a3a]" role="status">
          <span>{notice}</span>
          <button type="button" className="btn-ghost" onClick={() => setNotice('')}>Dismiss</button>
        </div>
      )}
      <div className="flex flex-col gap-3 sm:flex-row">
        <SearchBar value={search} onChange={setSearch} />
        <label className="sm:w-56">
          <span className="sr-only">Filter by status</span>
          <select className="field" value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="">All statuses</option>
            {STATUSES.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
      </div>

      {error && <ErrorMessage message={error} />}
      {loading && applications.length === 0 ? (
        <Loading label="Loading applications..." />
      ) : error && applications.length === 0 ? null : (
        <ApplicationTable
          applications={applications}
          onDelete={setPendingDelete}
          emptyTitle={emptyTitle}
          emptyBody={emptyBody}
          emptyAction={hasFilters ? null : <Link to="/applications/new" className="btn-primary mt-5">Add application</Link>}
        />
      )}
      {loading && applications.length > 0 && <p className="text-sm text-muted">Updating results...</p>}

      {pendingDelete && (
        <ConfirmDialog
          title="Delete this application?"
          message={`${pendingDelete.companyName} — ${pendingDelete.jobRole} will be removed. This cannot be undone.`}
          busy={deleting}
          onConfirm={confirmDelete}
          onCancel={() => !deleting && setPendingDelete(null)}
        />
      )}
    </div>
  );
}
