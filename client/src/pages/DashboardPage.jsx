import { useCallback, useEffect, useState } from 'react';
import ConfirmDialog from '../components/ConfirmDialog';
import Dashboard from '../components/Dashboard';
import ErrorMessage from '../components/ErrorMessage';
import Loading from '../components/Loading';
import { deleteApplication, getStats } from '../services/applicationService';
import { getErrorMessage } from '../services/api';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      setStats(await getStats());
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function confirmDelete() {
    if (!pendingDelete) return;
    try {
      setDeleting(true);
      await deleteApplication(pendingDelete._id);
      setPendingDelete(null);
      await load();
    } catch (err) {
      setError(getErrorMessage(err));
      setPendingDelete(null);
    } finally {
      setDeleting(false);
    }
  }

  if (loading && !stats) return <Loading label="Loading dashboard..." />;

  return (
    <div className="space-y-4">
      {error && <ErrorMessage message={error} onRetry={load} />}
      {stats && (
        <Dashboard
          stats={stats}
          onDelete={(application) => {
            setError('');
            setPendingDelete(application);
          }}
        />
      )}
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
