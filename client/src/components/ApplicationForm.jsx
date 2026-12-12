import { useState } from 'react';
import { Link } from 'react-router-dom';
import { JOB_TYPES, STATUSES } from '../constants';
import ErrorMessage from './ErrorMessage';

function FieldError({ message }) {
  if (!message) return null;
  return <p className="mt-1.5 text-sm text-[#b42318]">{message}</p>;
}

function validate(values) {
  const errors = {};
  const companyName = values.companyName.trim();
  const jobRole = values.jobRole.trim();
  const location = values.location.trim();

  if (!companyName) errors.companyName = 'Company name is required.';
  else if (companyName.length < 2 || companyName.length > 120) {
    errors.companyName = 'Company name must be between 2 and 120 characters.';
  }

  if (!jobRole) errors.jobRole = 'Job role is required.';
  else if (jobRole.length < 2 || jobRole.length > 120) {
    errors.jobRole = 'Job role must be between 2 and 120 characters.';
  }

  if (!location) errors.location = 'Location is required.';
  else if (location.length < 2 || location.length > 120) {
    errors.location = 'Location must be between 2 and 120 characters.';
  }

  if (!JOB_TYPES.includes(values.jobType)) errors.jobType = 'Job type must be Internship or Full-time.';
  if (!STATUSES.includes(values.status)) errors.status = 'Choose a valid status.';
  if (!values.applicationDate) errors.applicationDate = 'Application date is required.';
  else if (Number.isNaN(new Date(values.applicationDate).getTime())) {
    errors.applicationDate = 'Enter a valid application date.';
  }

  if (values.description.trim().length > 5000) errors.description = 'Job description must be 5000 characters or fewer.';
  if (values.notes.trim().length > 5000) errors.notes = 'Notes must be 5000 characters or fewer.';

  return errors;
}

export default function ApplicationForm({
  initialValues,
  submitLabel,
  onSubmit,
  serverError,
  fieldErrors = {},
  saving = false,
}) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  function update(field, value) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    await onSubmit({
      companyName: values.companyName.trim(),
      jobRole: values.jobRole.trim(),
      jobType: values.jobType,
      location: values.location.trim(),
      applicationDate: values.applicationDate,
      status: values.status,
      description: values.description.trim(),
      notes: values.notes.trim(),
    });
  }

  const shown = { ...fieldErrors, ...errors };

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-line bg-white p-5 shadow-card md:p-6" noValidate>
      <ErrorMessage message={serverError} />
      <div className={`grid gap-5 md:grid-cols-2 ${serverError ? 'mt-5' : ''}`}>
        <div>
          <label className="label" htmlFor="companyName">Company name</label>
          <input id="companyName" className="field" value={values.companyName} onChange={(event) => update('companyName', event.target.value)} placeholder="Northwind Labs" />
          <FieldError message={shown.companyName} />
        </div>
        <div>
          <label className="label" htmlFor="jobRole">Job role</label>
          <input id="jobRole" className="field" value={values.jobRole} onChange={(event) => update('jobRole', event.target.value)} placeholder="Software Developer Intern" />
          <FieldError message={shown.jobRole} />
        </div>
        <div>
          <label className="label" htmlFor="jobType">Job type</label>
          <select id="jobType" className="field" value={values.jobType} onChange={(event) => update('jobType', event.target.value)}>
            {JOB_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
          </select>
          <FieldError message={shown.jobType} />
        </div>
        <div>
          <label className="label" htmlFor="location">Location</label>
          <input id="location" className="field" value={values.location} onChange={(event) => update('location', event.target.value)} placeholder="Hyderabad" />
          <FieldError message={shown.location} />
        </div>
        <div>
          <label className="label" htmlFor="applicationDate">Application date</label>
          <input id="applicationDate" type="date" className="field" value={values.applicationDate} onChange={(event) => update('applicationDate', event.target.value)} />
          <FieldError message={shown.applicationDate} />
        </div>
        <div>
          <label className="label" htmlFor="status">Application status</label>
          <select id="status" className="field" value={values.status} onChange={(event) => update('status', event.target.value)}>
            {STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
          </select>
          <FieldError message={shown.status} />
        </div>
        <div className="md:col-span-2">
          <label className="label" htmlFor="description">Job description</label>
          <textarea id="description" rows="4" className="field" value={values.description} onChange={(event) => update('description', event.target.value)} placeholder="What does the role involve?" />
          <FieldError message={shown.description} />
        </div>
        <div className="md:col-span-2">
          <label className="label" htmlFor="notes">Notes</label>
          <textarea id="notes" rows="3" className="field" value={values.notes} onChange={(event) => update('notes', event.target.value)} placeholder="Referrals, follow-ups, or interview notes" />
          <FieldError message={shown.notes} />
        </div>
      </div>
      <div className="mt-6 flex items-center justify-end gap-2">
        <Link to="/applications" className="btn-secondary">Cancel</Link>
        <button type="submit" className="btn-primary" disabled={saving}>
          {saving ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
