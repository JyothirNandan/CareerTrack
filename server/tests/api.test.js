const { describe, test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('child_process');
const path = require('path');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const request = require('supertest');

const validApplication = {
  companyName: 'Northwind Labs',
  jobRole: 'Software Developer Intern',
  jobType: 'Internship',
  location: 'Hyderabad',
  applicationDate: '2026-12-01',
  status: 'Applied',
  description: 'Build internal tools for the placement cell.',
  notes: 'Alumni referral.',
};

describe('CareerTrack API', () => {
  let mongod;
  let app;

  before(async () => {
    mongod = await MongoMemoryServer.create();
    process.env.MONGODB_URI = mongod.getUri();
    const connectDB = require('../config/db');
    await connectDB();
    app = require('../app');
  }, { timeout: 180000 });

  after(async () => {
    await mongoose.disconnect();
    if (mongod) await mongod.stop();
  });

  test('rejects an invalid application', async () => {
    const response = await request(app).post('/api/applications').send({
      companyName: 'A',
      jobRole: '',
      jobType: 'Contract',
      location: '',
      applicationDate: 'not-a-date',
      status: 'Pending',
    });

    assert.equal(response.status, 400);
    assert.equal(response.body.success, false);
    assert.ok(response.body.errors.companyName);
    assert.ok(response.body.errors.jobRole);
    assert.ok(response.body.errors.jobType);
    assert.ok(response.body.errors.location);
    assert.ok(response.body.errors.applicationDate);
    assert.ok(response.body.errors.status);
  });

  test('rejects invalid JSON', async () => {
    const response = await request(app)
      .post('/api/applications')
      .set('Content-Type', 'application/json')
      .send('{');

    assert.equal(response.status, 400);
    assert.match(response.body.message, /valid JSON/i);
  });

  test('creates, reads, updates, filters, and deletes an application', async () => {
    const created = await request(app).post('/api/applications').send(validApplication);
    assert.equal(created.status, 201);
    assert.equal(created.body.data.companyName, 'Northwind Labs');
    assert.ok(created.body.data.createdAt);
    assert.ok(created.body.data.updatedAt);

    const id = created.body.data._id;

    const second = await request(app).post('/api/applications').send({
      ...validApplication,
      companyName: 'Harbor Systems',
      jobRole: 'Backend Engineer',
      jobType: 'Full-time',
      status: 'Interview',
    });
    assert.equal(second.status, 201);

    const list = await request(app).get('/api/applications');
    assert.equal(list.status, 200);
    assert.equal(list.body.count, 2);

    const search = await request(app).get('/api/applications').query({ search: 'harbor' });
    assert.equal(search.status, 200);
    assert.equal(search.body.count, 1);
    assert.equal(search.body.data[0].companyName, 'Harbor Systems');

    const roleSearch = await request(app).get('/api/applications').query({ search: 'developer intern' });
    assert.equal(roleSearch.body.count, 1);
    assert.equal(roleSearch.body.data[0].jobRole, 'Software Developer Intern');

    const filtered = await request(app).get('/api/applications').query({ status: 'Interview' });
    assert.equal(filtered.body.count, 1);
    assert.equal(filtered.body.data[0].status, 'Interview');

    const badFilter = await request(app).get('/api/applications').query({ status: 'Pending' });
    assert.equal(badFilter.status, 400);

    const fetched = await request(app).get(`/api/applications/${id}`);
    assert.equal(fetched.status, 200);
    assert.equal(fetched.body.data.notes, 'Alumni referral.');

    const missing = await request(app).get('/api/applications/507f1f77bcf86cd799439011');
    assert.equal(missing.status, 404);

    const invalidId = await request(app).get('/api/applications/not-an-id');
    assert.equal(invalidId.status, 400);

    const updated = await request(app).put(`/api/applications/${id}`).send({ status: 'Selected', notes: 'Offer received.' });
    assert.equal(updated.status, 200);
    assert.equal(updated.body.data.status, 'Selected');
    assert.equal(updated.body.data.notes, 'Offer received.');
    assert.equal(updated.body.data.companyName, 'Northwind Labs');

    const emptyUpdate = await request(app).put(`/api/applications/${id}`).send({});
    assert.equal(emptyUpdate.status, 400);

    const missingUpdate = await request(app).put('/api/applications/507f1f77bcf86cd799439011').send({ status: 'Rejected' });
    assert.equal(missingUpdate.status, 404);

    const stats = await request(app).get('/api/applications/stats');
    assert.equal(stats.status, 200);
    assert.equal(stats.body.data.total, 2);
    assert.equal(stats.body.data.selected, 1);
    assert.equal(stats.body.data.interview, 1);
    assert.equal(stats.body.data.applied, 0);
    assert.equal(stats.body.data.rejected, 0);
    assert.equal(stats.body.data.recent.length, 2);

    const removed = await request(app).delete(`/api/applications/${id}`);
    assert.equal(removed.status, 200);
    assert.equal(removed.body.message, 'Application deleted.');

    const gone = await request(app).get(`/api/applications/${id}`);
    assert.equal(gone.status, 404);

    const removeMissing = await request(app).delete('/api/applications/507f1f77bcf86cd799439011');
    assert.equal(removeMissing.status, 404);

    const invalidDelete = await request(app).delete('/api/applications/not-an-id');
    assert.equal(invalidDelete.status, 400);

    const afterDelete = await request(app).get('/api/applications/stats');
    assert.equal(afterDelete.body.data.total, 1);
    assert.equal(afterDelete.body.data.selected, 0);
    assert.equal(afterDelete.body.data.interview, 1);
  });

  test('returns 404 for an unknown API route', async () => {
    const response = await request(app).get('/api/does-not-exist');
    assert.equal(response.status, 404);
  });
});

describe('MongoDB connection failures', () => {
  const serverDir = path.join(__dirname, '..');

  function runConnectionCheck(env) {
    return spawnSync(process.execPath, ['tests/connection-check.js'], {
      cwd: serverDir,
      env: { ...process.env, ...env },
      encoding: 'utf8',
      timeout: 20000,
    });
  }

  test('fails when MONGODB_URI is missing and does not claim success', () => {
    const env = { ...process.env };
    delete env.MONGODB_URI;
    const result = spawnSync(process.execPath, ['tests/connection-check.js'], {
      cwd: serverDir,
      env,
      encoding: 'utf8',
      timeout: 20000,
    });

    assert.notEqual(result.status, 0);
    assert.match(`${result.stdout}\n${result.stderr}`, /MONGODB_URI is missing/);
  });

  test('fails for an unreachable database and hides credentials', () => {
    const result = runConnectionCheck({
      MONGODB_URI: 'mongodb://careertrack-user:supersecret@127.0.0.1:1/careertrack?serverSelectionTimeoutMS=800',
    });
    const output = `${result.stdout}\n${result.stderr}`;

    assert.notEqual(result.status, 0);
    assert.match(output, /MongoDB connection failed/);
    assert.equal(output.includes('supersecret'), false);
    assert.equal(output.includes('careertrack-user'), false);
  });
});
