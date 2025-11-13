import { Router } from 'express';
import { getQuote } from '../services/quote.service';

export const quoteRouter = Router();

quoteRouter.get('/', async (_req, res) => {
    try {
        const quote = await getQuote();
        res.json({ quote });
    } catch (err) {
        console.error('Error getting quote:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});
