import { Show, SignInButton } from "@clerk/react";
import { useBugs } from "../../hooks/useBugs";
import { AddBugForm } from "../common/add-bug-form/AddBugForm";
import { BugList } from "../common/bug-list/BugList";
import "./Bugs.css";

/**
 * Feature Page
 * purpose: let an admin manage a list of exotic bugs, grouped under a fixed set of categories.
 * The bugs come from the useBugs hook, which asks bugService, which asks
 * bugRepository. This replaces passing the bugs down from App as props.
 * The count is received from App because the other pages share it.
 */
export function Bugs({ bugCount }: { bugCount: number }) {
    const { bugs, loading, error, addBug, removeBug } = useBugs();

    return (
        <>
            <header>
                <h1>Bugs List</h1>
                <span>Add new bugs or remove old ones from the journal.</span>
            </header>
            <main>
                <Show when="signed-in">
                    <p>Total Bugs Discovered: {bugCount}</p>
                    <AddBugForm onAdd={addBug} />
                </Show>
                <Show when="signed-out">
                    <p>Log in to add or remove bugs.</p>
                    <SignInButton mode="modal">
                        <button>Log In</button>
                    </SignInButton>
                </Show>
                {error && <p className="form-error" role="alert">{error}</p>}
                {loading ? (
                    <p>Loading bugs...</p>
                ) : (
                    <BugList bugs={bugs} onRemove={removeBug} />
                )}
            </main>
        </>
    );
}

export default Bugs;