import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import router from './routes/index.js';
import { requestLogger } from './middleware/logger.js';
import { logger } from './utils/logger.js';
import { notFoundHandler, errorHandler } from './middleware/error.js';
import mongoose from 'mongoose';

const app = express();

const unused = "this will fail lint";

app.set('trust proxy', 1);

app.use(express.json());
app.use(requestLogger);

app.get('/health', (req, res): void => {
  res.status(200).json({
    success: true,
    data: { status: 'ok' },
    error: null,
  });
});

app.use(router);

app.use(notFoundHandler);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

mongoose
  .connect(process.env.MONGO_URI!)
  .then(() => {
    logger.info('MongoDB connected');
    app.listen(PORT, () => logger.info(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    logger.error('Connection error', { error: err.message, stack: err.stack });
  });
