import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ApplicationDetails from '../components/ApplicationDetails';
import ConfirmDialog from '../components/ConfirmDialog';
import ErrorMessage from '../components/ErrorMessage';
import Loading from '../components/Loading';
import { deleteApplication, getApplication, updateApplication } from '../services/applicationService';
import { getErrorMessage } from '../services/api';

export default function ApplicationDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusError, setStatusError] = useState('');
  const [saving, setSaving] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      setApplication(await getApplication(id));
    } catch (err) {
      setApplication(null);
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  async function handleStatus(status) {
    try {
      setSaving(true);
      setStatusError('');
      setApplication(await updateApplication(id, { status }));
    } catch (err) {
      setStatusError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    try {
      setDeleting(true);
      await deleteApplication(id);
      navigate('/applications', { state: { notice: 'Application deleted.' } });
    } catch (err) {
      setConfirming(false);
      setError(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  }

  if (loading) return <Loading label="Loading application..." />;
  if (error && !application) return <ErrorMessage message={error} onRetry={load} />;
  if (!application) return null;

  return (
    <>
      {error && <div className="mb-4"><ErrorMessage message={error} /></div>}
      <ApplicationDetails
        key={`${application._id}-${application.updatedAt}`}
        application={application}
        onUpdateStatus={handleStatus}
        onAskDelete={() => setConfirming(true)}
        saving={saving}
        statusError={statusError}
      />
      {confirming && (
        <ConfirmDialog
          title="Delete this application?"
          message={`${application.companyName} — ${application.jobRole} will be removed. This cannot be undone.`}
          busy={deleting}
          onConfirm={handleDelete}
          onCancel={() => !deleting && setConfirming(false)}
        />
      )}
    </>
  );
}
