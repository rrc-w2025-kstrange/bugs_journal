export interface CollectedBug {
    id: number;
    userId: string;
    bugId: number;
    name: string;
    scientificName: string | null;
    category: string;
    dateCollected: string;
}

// The user ID is no longer sent from the front end. The back end gets it from the login token.
export type NewCollectedBug = Pick<CollectedBug, 'bugId'>;