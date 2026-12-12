const Application = require('../models/Application');

const { JOB_TYPES, STATUSES } = Application;

function isValidDate(value) {
  const date = new Date(value);
  return !Number.isNaN(date.getTime());
}

function readText(body, field) {
  if (body[field] === undefined || body[field] === null) return undefined;
  return String(body[field]).trim();
}

function validateApplication(body, { partial }) {
  const errors = {};
  const data = {};
  const source = body && typeof body === 'object' && !Array.isArray(body) ? body : null;

  if (!source) {
    return { errors: { form: 'Request body must be a JSON object.' }, data };
  }

  function takeText(field, label, min, max, required) {
    const value = readText(source, field);
    if (value === undefined) {
      if (!partial && required) errors[field] = `${label} is required.`;
      return;
    }
    if (!value) {
      errors[field] = `${label} is required.`;
      return;
    }
    if (value.length < min || value.length > max) {
      errors[field] = `${label} must be between ${min} and ${max} characters.`;
      return;
    }
    data[field] = value;
  }

  function takeOptionalText(field, label, max) {
    const value = readText(source, field);
    if (value === undefined) {
      if (!partial) data[field] = '';
      return;
    }
    if (value.length > max) {
      errors[field] = `${label} must be ${max} characters or fewer.`;
      return;
    }
    data[field] = value;
  }

  takeText('companyName', 'Company name', 2, 120, true);
  takeText('jobRole', 'Job role', 2, 120, true);
  takeText('location', 'Location', 2, 120, true);

  if (source.jobType === undefined || source.jobType === null || source.jobType === '') {
    if (!partial) errors.jobType = 'Job type is required.';
  } else if (!JOB_TYPES.includes(source.jobType)) {
    errors.jobType = 'Job type must be Internship or Full-time.';
  } else {
    data.jobType = source.jobType;
  }

  if (source.status === undefined || source.status === null || source.status === '') {
    if (!partial) errors.status = 'Status is required.';
  } else if (!STATUSES.includes(source.status)) {
    errors.status = 'Status must be Applied, Interview, Selected, or Rejected.';
  } else {
    data.status = source.status;
  }

  const dateProvided = Object.prototype.hasOwnProperty.call(source, 'applicationDate');
  if (!dateProvided) {
    if (!partial) errors.applicationDate = 'Application date is required.';
  } else if (source.applicationDate === null || String(source.applicationDate).trim() === '') {
    errors.applicationDate = 'Application date is required.';
  } else if (!isValidDate(source.applicationDate)) {
    errors.applicationDate = 'Enter a valid application date.';
  } else {
    data.applicationDate = new Date(source.applicationDate);
  }

  takeOptionalText('description', 'Job description', 5000);
  takeOptionalText('notes', 'Notes', 5000);

  if (partial && Object.keys(errors).length === 0 && Object.keys(data).length === 0) {
    errors.form = 'Provide at least one field to update.';
  }

  return { errors, data };
}

function respondWithErrors(res, errors) {
  const { form, ...fieldErrors } = errors;
  res.status(400).json({
    success: false,
    message: form || 'Please correct the highlighted fields.',
    errors: fieldErrors,
  });
}

function validateCreate(req, res, next) {
  const { errors, data } = validateApplication(req.body, { partial: false });
  if (Object.keys(errors).length > 0) {
    respondWithErrors(res, errors);
    return;
  }
  req.validated = data;
  next();
}

function validateUpdate(req, res, next) {
  const { errors, data } = validateApplication(req.body, { partial: true });
  if (Object.keys(errors).length > 0) {
    respondWithErrors(res, errors);
    return;
  }
  req.validated = data;
  next();
}

module.exports = {
  validateCreate,
  validateUpdate,
  validateApplication,
};
