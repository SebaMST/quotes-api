import express from 'express';
import { healthRouter } from './routes/health.route';
import { quoteRouter } from './routes/quote.route';

export const app = express();

app.use(express.json());

app.use('/health', healthRouter);
app.use('/quote', quoteRouter);
