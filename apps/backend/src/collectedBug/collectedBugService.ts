import { collectedBugRepository } from './collectedBugRepository.js';
import { userRepository } from '../repositories/userRepository.js';

export const collectedBugService = {
  getAllForUser(userId: string) {
    return collectedBugRepository.findAllForUser(userId);
  },

  async add(userId: string, bugId: number) {
    // Make sure this Clerk user exists in our database before we link a bug to them
    await userRepository.findOrCreate(userId);
    return collectedBugRepository.create(userId, bugId);
  },

  remove(id: number, userId: string) {
    return collectedBugRepository.remove(id, userId);
  }
};