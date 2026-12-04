'use client';

import { useEffect, useState } from 'react';

export default function TestAuth() {
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<any>(null);

  useEffect(() => {
    fetch('/api/auth/session')
      .then(async (res) => {
        const text = await res.text();
        try {
          const json = JSON.parse(text);
          setResult(json);
        } catch (e) {
          setError({
            status: res.status,
            statusText: res.statusText,
            content: text.substring(0, 500)
          });
        }
      })
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Auth Debug Page</h1>
      {result && <pre>{JSON.stringify(result, null, 2)}</pre>}
      {error && (
        <div style={{ color: 'red' }}>
          <h3>Error Fetching Session</h3>
          <p>Status: {error.status} {error.statusText}</p>
          <p>Content Snippet:</p>
          <pre style={{ background: '#eee', padding: '10px' }}>{error.content}</pre>
        </div>
      )}
    </div>
  );
}
