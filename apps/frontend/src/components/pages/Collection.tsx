import { useState } from 'react';
import { useAuth, SignInButton } from '@clerk/react';
import type { FormEvent } from 'react';
import type { CollectedBug, NewCollectedBug } from '../../types/collectedBug';
import { useBugs } from '../../hooks/useBugs';

// This is the real collection page. It only runs for logged-in users.
// The collection itself is loaded in App, so the total can be shared with other pages.
interface CollectionProps {
  collectedBugs: CollectedBug[];
  addBug: (newBug: NewCollectedBug) => Promise<void>;
  removeBug: (id: number) => Promise<void>;
}

// This is the real collection page. It only runs for logged-in users.
function CollectionContent({ collectedBugs, addBug, removeBug }: CollectionProps) {
  const { bugs } = useBugs(); 

  const [selectedBugId, setSelectedBugId] = useState('');
  const [error, setError] = useState('');

  // Only offer bugs that are not collected yet
  const collectedIds = new Set(collectedBugs.map((item) => item.bugId));
  const availableBugs = bugs.filter((bug) => !collectedIds.has(bug.id));

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!selectedBugId) {
      setError('Please choose a bug.');
      return;
    }

    setError('');
    await addBug({ bugId: Number(selectedBugId) });
    setSelectedBugId('');
  };

  return (
    <section className="collection">
      <h2>My Bug Collection</h2>
      <p>Total Bugs Discovered: {collectedBugs.length}</p>

      <form onSubmit={handleSubmit}>
        <h3>Collect a Bug</h3>
        <select
          value={selectedBugId}
          onChange={(e) => setSelectedBugId(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        >
          <option value="">Choose a bug...</option>
          {availableBugs.map((bug) => (
            <option key={bug.id} value={bug.id}>
              {bug.name}
            </option>
          ))}
        </select>
        
        <button type="submit">Add Bug</button>
        
        {error && <span style={{ color: 'red', fontSize: '12px', display: 'block', marginTop: '5px' }}> {error} </span>}
      </form>
      
      <br />
      <br />

      <ul>
        {collectedBugs.map((item) => (
          <li key={item.id} style={{ marginBottom: '15px' }}>
            <strong>{item.name}</strong> ({item.scientificName ?? 'no scientific name'})
            <br />
            Category: {item.category} | Collected: {item.dateCollected.split('T')[0]}
            <br />
            <button
              onClick={() => removeBug(item.id)}
              style={{ color: 'red', marginTop: '5px' }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Guard: guests see a login message, logged-in users see their own collection.
export default function Collection(props: CollectionProps) {
  const { isLoaded, isSignedIn, userId } = useAuth();

  if (!isLoaded) {
    return <p>Loading...</p>;
  }

  if (!isSignedIn || !userId) {
    return (
      <section>
        <h2>My Bug Collection</h2>
        <p>Log in to see and manage your bug collection.</p>
        <SignInButton mode="modal">
          <button>Log In</button>
        </SignInButton>
      </section>
    );
  }

  // key={userId} makes React start fresh if a different account logs in.
  return <CollectionContent key={userId} {...props} />;
}