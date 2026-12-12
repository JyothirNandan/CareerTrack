const connectDB = require('../config/db');

connectDB()
  .then(() => {
    console.log('unexpected success');
    process.exit(0);
  })
  .catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
