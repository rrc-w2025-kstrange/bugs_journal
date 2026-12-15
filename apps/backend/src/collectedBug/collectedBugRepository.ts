import { prisma } from '../db/prisma.js';

export const collectedBugRepository = {
  // Only returns the bugs that belong to this user
  findAllForUser: async (userId: string) => {
    const rows = await prisma.collectedBug.findMany({
      where: { userId },
      include: { bug: true }
    });
    // Map the nested bug data to the top level for the frontend
    return rows.map(row => ({
      id: row.id,
      userId: row.userId,
      bugId: row.bugId,
      dateCollected: row.dateCollected.toISOString(),
      name: row.bug.name,
      scientificName: row.bug.scientificName,
      category: row.bug.category
    }));
  },

  create: async (userId: string, bugId: number) => {
    const row = await prisma.collectedBug.create({
      data: {
        userId,
        bugId,
      },
      include: { bug: true }
    });
    // Map the nested bug data to the top level for the frontend
    return {
      id: row.id,
      userId: row.userId,
      bugId: row.bugId,
      dateCollected: row.dateCollected.toISOString(),
      name: row.bug.name,
      scientificName: row.bug.scientificName,
      category: row.bug.category
    };
  },

  // Needs both the id AND the userId, so nobody can delete someone else's row
  remove: async (id: number, userId: string) => {
    const result = await prisma.collectedBug.deleteMany({
      where: { id, userId }
    });
    return result.count > 0; 
  }
};