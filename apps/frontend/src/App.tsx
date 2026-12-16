import { Routes, Route } from "react-router-dom";
import { useAuth } from "@clerk/react";
import { Layout } from "./components/common/layout/Layout";
import Landing from "./components/pages/Landing";
import { Bugs } from "./components/pages/Bugs";
import Collection from "./components/pages/Collection";
import Identification from "./components/pages/Identification";
import { useCollection } from "./hooks/useCollection";

/**
 * The collection is loaded here, once, so every page can share it.
 * The "Total Bugs Discovered" number is the number of bugs the logged-in user has collected.
 */
function AppContent() {
    const { collectedBugs, addBug, removeBug } = useCollection();
    const bugCount = collectedBugs.length;

    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<Landing />} />
                <Route path="bugs" element={<Bugs bugCount={bugCount} />} />
                <Route path="collection" element={
                    <Collection
                        collectedBugs={collectedBugs}
                        addBug={addBug}
                        removeBug={removeBug}
                    />
                } />
                <Route
                    path="identification"
                    element={<Identification bugCount={bugCount} />}
                />
            </Route>
        </Routes>
    );
}

export function App() {
    const { isLoaded, userId } = useAuth();

    if (!isLoaded) {
        return <p>Loading...</p>;
    }

    // key makes React start fresh (and reload the collection) when someone logs in or out.
    return <AppContent key={userId ?? "guest"} />;
}

export default App;