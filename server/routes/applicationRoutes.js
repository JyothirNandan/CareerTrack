const express = require('express');
const {
  getApplications,
  getStats,
  getApplication,
  createApplication,
  updateApplication,
  deleteApplication,
} = require('../controllers/applicationController');
const asyncHandler = require('../middleware/asyncHandler');
const { validateCreate, validateUpdate } = require('../middleware/validateApplication');

const router = express.Router();

// Register /stats before /:id so "stats" is not treated as an application id.
router.get('/stats', asyncHandler(getStats));
router.get('/', asyncHandler(getApplications));
router.get('/:id', asyncHandler(getApplication));
router.post('/', validateCreate, asyncHandler(createApplication));
router.put('/:id', validateUpdate, asyncHandler(updateApplication));
router.delete('/:id', asyncHandler(deleteApplication));

module.exports = router;
