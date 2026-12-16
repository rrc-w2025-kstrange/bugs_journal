import { useState, useEffect } from "react";
import { useAuth } from "@clerk/react";
import type { CollectedBug, NewCollectedBug } from "../types/collectedBug";
import { bugService } from "../services/bugService"; 

export function useCollection() {
    const { getToken, isSignedIn } = useAuth();
    const [collectedBugs, setCollectedBugs] = useState<CollectedBug[]>([]);
    const [isLoading, setIsLoading] = useState(Boolean(isSignedIn));

    useEffect(() => {
        // Guests have no collection, so there is nothing to load.
        if (!isSignedIn) {
            return;
        }

        let ignore = false;

        async function loadBugs() {
            try {
                const token = await getToken();
                if (!token) {
                    throw new Error("You must be logged in.");
                }

                const data = await bugService.getCollectedBugs(token);

                if (!ignore) {
                    setCollectedBugs(data);
                }
            } catch (error) {
                console.error(error);
            } finally {
                if (!ignore) {
                    setIsLoading(false);
                }
            }
        }

        loadBugs();

        return () => {
            ignore = true;
        };
    }, [getToken, isSignedIn]);

    const addBug = async (newBug: NewCollectedBug) => {
        try {
            const token = await getToken();
            if (!token) {
                throw new Error("You must be logged in.");
            }

            const added = await bugService.addCollectedBug(newBug, token);
            setCollectedBugs((current) => [...current, added]);
        } catch (error) {
            console.error("Error adding bug:", error);
        }
    };

    const removeBug = async (id: number) => {
        try {
            const token = await getToken();
            if (!token) {
                throw new Error("You must be logged in.");
            }

            await bugService.removeCollectedBug(id, token);
            setCollectedBugs((current) => current.filter((item) => item.id !== id));
        } catch (error) {
            console.error("Error deleting bug:", error);
        }
    };

    return { collectedBugs, isLoading, addBug, removeBug };
}