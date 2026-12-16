import { useState } from 'react';
import type { FormEvent } from 'react';
import { Show, SignInButton } from '@clerk/react';
import { useCollection } from '../../hooks/useCollection';
import { useBugs } from '../../hooks/useBugs';

export default function Collection() {
  const { collectedBugs, addBug, removeBug } = useCollection();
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
    // userId is no longer needed from the frontend; backend gets it from the session token
    await addBug({ bugId: Number(selectedBugId) } as any);
    setSelectedBugId('');
  };

  return (
    <section className="collection">
      <h2>My Bug Collection</h2>

      {/* Core 3: use Show when="signed-out" instead of SignedOut */}
      <Show when="signed-out">
        <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', textAlign: 'center', marginTop: '20px' }}>
          <h3>Sign in to view your collection</h3>
          <p>You must be logged in to view and manage your collected bugs.</p>
          <SignInButton mode="modal">
            <button style={{ padding: '8px 16px', cursor: 'pointer', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '4px' }}>
              Log In
            </button>
          </SignInButton>
        </div>
      </Show>

      {/* Core 3: use Show when="signed-in" instead of SignedIn */}
      <Show when="signed-in">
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
      </Show>
    </section>
  );
}