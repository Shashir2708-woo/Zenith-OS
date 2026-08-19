import { Router, Request, Response } from 'express';
import { executeZenithAI, UserContextPayload } from '../services/aiService';

export const aiRouter = Router();

aiRouter.post('/ai', async (req: Request, res: Response) => {
  try {
    const { prompt, mode = 'STUDY', userContext = {}, history = [] } = req.body;

    if (!prompt || typeof prompt !== 'string') {
      return res.status(400).json({ error: 'Prompt string is required.' });
    }

    const payload: UserContextPayload = {
      ...userContext,
      history,
    };

    const result = await executeZenithAI(prompt, mode, payload);
    return res.json(result);
  } catch (error: any) {
    console.error('[ZENITH AI Router Error]:', error);
    return res.status(500).json({
      error: 'Zenith intelligence core encountered an internal exception.',
      details: error?.message || 'Unknown error',
    });
  }
});

aiRouter.post('/optimize-study', async (req: Request, res: Response) => {
  try {
    const { userContext = {}, subjects = [] } = req.body;
    const prompt = `Perform an exhaustive study optimization audit for my current subjects: ${JSON.stringify(
      subjects
    )}. Formulate precise time reallocations, spaced repetition intervals, and daily Pomodoro recommendations.`;

    const result = await executeZenithAI(prompt, 'STUDY', userContext);
    return res.json(result);
  } catch (error: any) {
    console.error('[ZENITH Study Optimization Error]:', error);
    return res.status(500).json({
      error: 'Failed to synthesize study optimization matrix.',
    });
  }
});
