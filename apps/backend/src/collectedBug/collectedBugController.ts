import { Request, Response } from 'express';
import { getAuth } from '@clerk/express';
import { prisma } from '../db/prisma.js';
import { collectedBugService } from './collectedBugService.js';

export const collectedBugController = {
  getMine: async (req: Request, res: Response) => {
    const { userId } = getAuth(req);
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const user = await prisma.user.findUnique({ where: { clerkId: userId } });
    if (!user) {
      res.status(404).json({ error: 'User not found. Sync user first.' });
      return;
    }

    const bugs = await collectedBugService.getByUserId(user.id);
    res.json(bugs);
  },

  // Keep getAll only if you want a public/guest view; otherwise remove it.
  getAll: async (_req: Request, res: Response) => {
    const bugs = await collectedBugService.getAll();
    res.json(bugs);
  },

  create: async (req: Request, res: Response) => {
    const { userId } = getAuth(req);
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const user = await prisma.user.findUnique({ where: { clerkId: userId } });
    if (!user) {
      res.status(404).json({ error: 'User not found. Sync user first.' });
      return;
    }

    // Ignore any userId the client sent; force the logged-in user's ID.
    const newBug = await collectedBugService.add({
      ...req.body,
      userId: user.id,
    });
    res.status(201).json(newBug);
  },

  delete: async (req: Request, res: Response) => {
    const { userId } = getAuth(req);
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const id = Number(req.params.id);
    const deleted = await collectedBugService.remove(id);

    if (!deleted) {
      res.status(404).json({ error: 'Collected bug not found' });
      return;
    }
    res.sendStatus(204);
  }
};