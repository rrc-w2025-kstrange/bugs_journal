import { prisma } from '../db/prisma.js';

const mapRow = (row: {
  id: number;
  userId: number;
  bugId: number;
  dateCollected: Date;
  bug: { name: string; scientificName: string | null; category: string };
}) => ({
  id: row.id,
  userId: row.userId,
  bugId: row.bugId,
  dateCollected: row.dateCollected.toISOString(),
  name: row.bug.name,
  scientificName: row.bug.scientificName,
  category: row.bug.category
});

export const collectedBugRepository = {
  findAll: async () => {
    const rows = await prisma.collectedBug.findMany({
      include: { bug: true }
    });
    // Map the nested bug data to the top level for the frontend
    return rows.map(mapRow);
  },

  findByUserId: async (userId: number) => {
    const rows = await prisma.collectedBug.findMany({
      where: { userId },
      include: { bug: true }
    });
    // Map the nested bug data to the top level for the frontend
    return rows.map(mapRow);
  },

  create: async (data: { userId: number; bugId: number }) => {
    const row = await prisma.collectedBug.create({
      data: {
        userId: data.userId,
        bugId: data.bugId,
      },
      include: { bug: true }
    });
    // Map the nested bug data to the top level for the frontend
    return mapRow(row);
  },

  remove: async (id: number) => {
    const result = await prisma.collectedBug.deleteMany({
      where: { id }
    });
    return result.count > 0; 
  },

  findById: async (id: number) => {
    return await prisma.collectedBug.findUnique({ where: { id } });
  }
};