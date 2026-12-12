const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const app = require('./app');
const connectDB = require('./config/db');

const port = Number(process.env.PORT) || 5000;

connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`CareerTrack API listening on port ${port}`);
    });
  })
  .catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
