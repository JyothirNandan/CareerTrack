import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ApplicationForm from '../components/ApplicationForm';
import ErrorMessage from '../components/ErrorMessage';
import Loading from '../components/Loading';
import { emptyApplication } from '../constants';
import { createApplication, getApplication, updateApplication } from '../services/applicationService';
import { getErrorMessage, getFieldErrors } from '../services/api';
import { toDateInput } from '../utils/format';

export default function ApplicationFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [initialValues, setInitialValues] = useState(isEdit ? null : emptyApplication);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [serverError, setServerError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (!isEdit) return undefined;
    const controller = new AbortController();

    async function load() {
      try {
        setLoading(true);
        setLoadError('');
        const application = await getApplication(id, controller.signal);
        setInitialValues({
          companyName: application.companyName,
          jobRole: application.jobRole,
          jobType: application.jobType,
          location: application.location,
          applicationDate: toDateInput(application.applicationDate),
          status: application.status,
          description: application.description || '',
          notes: application.notes || '',
        });
      } catch (err) {
        if (controller.signal.aborted || err?.code === 'ERR_CANCELED') return;
        setLoadError(getErrorMessage(err));
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, [id, isEdit]);

  async function handleSubmit(payload) {
    try {
      setSaving(true);
      setServerError('');
      setFieldErrors({});
      const saved = isEdit ? await updateApplication(id, payload) : await createApplication(payload);
      navigate(`/applications/${saved._id}`);
    } catch (err) {
      setServerError(getErrorMessage(err));
      setFieldErrors(getFieldErrors(err));
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <Loading label="Loading application..." />;
  if (loadError) return <ErrorMessage message={loadError} onRetry={() => window.location.reload()} />;
  if (!initialValues) return null;

  return (
    <ApplicationForm
      key={isEdit ? id : 'new'}
      initialValues={initialValues}
      submitLabel={isEdit ? 'Save changes' : 'Create application'}
      onSubmit={handleSubmit}
      serverError={serverError}
      fieldErrors={fieldErrors}
      saving={saving}
    />
  );
}
