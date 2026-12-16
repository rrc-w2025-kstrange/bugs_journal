import type { CollectedBug, NewCollectedBug } from "../types/collectedBug";

const API_URL = `${import.meta.env.VITE_API_BASE_URL}/api/collected-bugs`;

export const collectionRepository = {
  getCollectedBugs: async (token: string): Promise<CollectedBug[]> => {
    const response = await fetch(`${API_URL}/mine`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) throw new Error('Failed to fetch');
    return response.json();
  },

  addCollectedBug: async (newBug: NewCollectedBug, token: string): Promise<CollectedBug> => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(newBug),
    });
    if (!response.ok) throw new Error('Failed to add');
    return response.json();
  },

  removeCollectedBug: async (id: number, token: string): Promise<void> => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) throw new Error('Failed to delete');
  }
};