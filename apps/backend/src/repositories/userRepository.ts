import { prisma } from "../db/prisma";

export const userRepository = {
  // "upsert" = update + insert. If the user exists, return them. If not, create them first.
  findOrCreate(id: string) {
    return prisma.user.upsert({
      where: { id },
      update: {},
      create: { id }
    });
  }
};