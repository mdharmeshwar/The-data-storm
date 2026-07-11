require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');
const logger = require('./middleware/logger');
const postRoutes = require('./routes/postRoutes');
const userRoutes = require('./routes/userRoutes');
const authRouter = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.use(express.json());
    app.use(logger);

    app.get('/', (req, res) => {
      res.status(200).json({ message: 'Welcome to The Data Storm API' });
    });

    app.use('/posts', postRoutes);
    app.use('/users', userRoutes);
    app.use('/', authRouter());

    app.use((req, res) => {
      res.status(404).json({ message: 'Route not found' });
    });

    app.use((err, req, res, next) => {
      if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ message: 'Invalid JSON' });
      }
      res.status(500).json({ message: 'Internal server error' });
    });

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  });

module.exports = app;
