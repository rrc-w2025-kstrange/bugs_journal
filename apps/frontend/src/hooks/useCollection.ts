import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@clerk/react";
import type { CollectedBug, NewCollectedBug } from "../types/collectedBug";
import { bugService } from "../services/bugService";

export function useCollection() {
    const { isSignedIn, getToken } = useAuth();
    const [collectedBugs, setCollectedBugs] = useState<CollectedBug[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchBugs = useCallback(async () => {
        // Guests don't have a collection — skip the request entirely
        if (!isSignedIn) {
            setCollectedBugs([]);
            setIsLoading(false);
            return;
        }

        try {
            setIsLoading(true);
            const token = await getToken();
            if (!token) return;

            // this will call the service layer instead of the repository
            const data = await bugService.getCollectedBugs(token);
            setCollectedBugs(data);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    }, [isSignedIn, getToken]);

    useEffect(() => {
        fetchBugs();
    }, [fetchBugs]);

    const addBug = async (newBug: NewCollectedBug) => {
        try {
            const token = await getToken();
            if (!token) return;
            await bugService.addCollectedBug(newBug, token);
            await fetchBugs(); // Refresh the list after adding
        } catch (error) {
            console.error("Error adding bug:", error);
        }
    };

    const removeBug = async (id: number) => {
        try {
            const token = await getToken();
            if (!token) return;
            await bugService.removeCollectedBug(id, token);
            await fetchBugs(); // Refresh the list after deletion
        } catch (error) {
            console.error("Error deleting bug:", error);
        }
    };

    return { collectedBugs, isLoading, addBug, removeBug };
}