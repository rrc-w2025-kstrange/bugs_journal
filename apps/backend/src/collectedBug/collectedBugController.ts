import { Request, Response } from 'express';
import { getAuth } from '@clerk/express';
import { collectedBugService } from './collectedBugService.js';

export const collectedBugController = {
  getAll: async (req: Request, res: Response) => {
    const { userId } = getAuth(req);

    if (!userId) {
      res.status(401).json({ error: 'You must be logged in.' });
      return;
    }

    const bugs = await collectedBugService.getAllForUser(userId);

    // This list is private to the user, so it should never be cached.
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(bugs);
  },

  create: async (req: Request, res: Response) => {
    const { userId } = getAuth(req);

    if (!userId) {
      res.status(401).json({ error: 'You must be logged in.' });
      return;
    }

    const newBug = await collectedBugService.add(userId, req.body.bugId);
    res.status(201).json(newBug);
  },

  delete: async (req: Request, res: Response) => {
    const { userId } = getAuth(req);

    if (!userId) {
      res.status(401).json({ error: 'You must be logged in.' });
      return;
    }

    const id = Number(req.params.id);
    const deleted = await collectedBugService.remove(id, userId);

    if (!deleted) {
      res.status(404).json({ error: 'Collected bug not found' });
      return;
    }
    res.sendStatus(204);
  }
};