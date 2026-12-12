const mongoose = require('mongoose');
const Application = require('../models/Application');

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function httpError(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

function assertValidId(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw httpError(400, 'Invalid application id.');
  }
}

async function getApplications(req, res) {
  const filter = {};
  const search = String(req.query.search || '').trim();
  const status = String(req.query.status || '').trim();

  if (search) {
    const pattern = new RegExp(escapeRegex(search.slice(0, 100)), 'i');
    filter.$or = [{ companyName: pattern }, { jobRole: pattern }];
  }

  if (status) {
    if (!Application.STATUSES.includes(status)) {
      throw httpError(400, 'Status must be Applied, Interview, Selected, or Rejected.');
    }
    filter.status = status;
  }

  const applications = await Application.find(filter).sort({ applicationDate: -1, createdAt: -1 });
  res.json({ success: true, count: applications.length, data: applications });
}

async function getStats(req, res) {
  const grouped = await Application.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);

  const counts = { Applied: 0, Interview: 0, Selected: 0, Rejected: 0 };
  grouped.forEach((row) => {
    if (Object.prototype.hasOwnProperty.call(counts, row._id)) {
      counts[row._id] = row.count;
    }
  });

  const recent = await Application.find().sort({ createdAt: -1 }).limit(5);
  const total = counts.Applied + counts.Interview + counts.Selected + counts.Rejected;

  res.json({
    success: true,
    data: {
      total,
      applied: counts.Applied,
      interview: counts.Interview,
      selected: counts.Selected,
      rejected: counts.Rejected,
      recent,
    },
  });
}

async function getApplication(req, res) {
  assertValidId(req.params.id);
  const application = await Application.findById(req.params.id);
  if (!application) throw httpError(404, 'Application not found.');
  res.json({ success: true, data: application });
}

async function createApplication(req, res) {
  const application = await Application.create(req.validated);
  res.status(201).json({ success: true, data: application });
}

async function updateApplication(req, res) {
  assertValidId(req.params.id);
  const application = await Application.findByIdAndUpdate(req.params.id, req.validated, {
    new: true,
    runValidators: true,
  });
  if (!application) throw httpError(404, 'Application not found.');
  res.json({ success: true, data: application });
}

async function deleteApplication(req, res) {
  assertValidId(req.params.id);
  const application = await Application.findByIdAndDelete(req.params.id);
  if (!application) throw httpError(404, 'Application not found.');
  res.json({ success: true, message: 'Application deleted.' });
}

module.exports = {
  getApplications,
  getStats,
  getApplication,
  createApplication,
  updateApplication,
  deleteApplication,
};
