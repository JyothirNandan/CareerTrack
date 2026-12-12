const mongoose = require('mongoose');

const JOB_TYPES = ['Internship', 'Full-time'];
const STATUSES = ['Applied', 'Interview', 'Selected', 'Rejected'];

const applicationSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: [true, 'Company name is required.'],
      trim: true,
      minlength: [2, 'Company name must be between 2 and 120 characters.'],
      maxlength: [120, 'Company name must be between 2 and 120 characters.'],
    },
    jobRole: {
      type: String,
      required: [true, 'Job role is required.'],
      trim: true,
      minlength: [2, 'Job role must be between 2 and 120 characters.'],
      maxlength: [120, 'Job role must be between 2 and 120 characters.'],
    },
    jobType: {
      type: String,
      required: [true, 'Job type is required.'],
      enum: {
        values: JOB_TYPES,
        message: 'Job type must be Internship or Full-time.',
      },
    },
    location: {
      type: String,
      required: [true, 'Location is required.'],
      trim: true,
      minlength: [2, 'Location must be between 2 and 120 characters.'],
      maxlength: [120, 'Location must be between 2 and 120 characters.'],
    },
    applicationDate: {
      type: Date,
      required: [true, 'Application date is required.'],
    },
    status: {
      type: String,
      required: [true, 'Status is required.'],
      enum: {
        values: STATUSES,
        message: 'Status must be Applied, Interview, Selected, or Rejected.',
      },
      default: 'Applied',
    },
    description: {
      type: String,
      trim: true,
      maxlength: [5000, 'Job description must be 5000 characters or fewer.'],
      default: '',
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [5000, 'Notes must be 5000 characters or fewer.'],
      default: '',
    },
  },
  { timestamps: true }
);

applicationSchema.index({ status: 1, applicationDate: -1 });

const Application = mongoose.model('Application', applicationSchema);
Application.JOB_TYPES = JOB_TYPES;
Application.STATUSES = STATUSES;

module.exports = Application;
