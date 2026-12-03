
import React, { useState, useEffect, useCallback } from 'react';

// 1. Create a reusable Custom Hook
function useFetch<T>(url: string) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Fake API data
  const fetchData = useCallback(() => {
    setLoading(true);
    setError(null);

    setTimeout(() => {
      try {
        if (url === '/api/books') {
          setData([
            { id: 1, name: 'React Basics' },
            { id: 2, name: 'JavaScript Guide' },
            { id: 3, name: 'TypeScript Handbook' }
          ] as T[]);
        } else if (url === '/api/clubs') {
          setData([
            { id: 1, name: 'Coding Club' },
            { id: 2, name: 'Robotics Club' },
            { id: 3, name: 'AI Club' }
          ] as T[]);
        } else {
          throw new Error('API not found');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Something went wrong');
        setData([]);
      } finally {
        setLoading(false);
      }
    }, 400);
  }, [url]);

  // Load data when the URL changes
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Return everything the component needs
  return {
    data,
    loading,
    error,
    refetch: fetchData
  };
}

// 2. Widget 1: Books
const BooksWidget: React.FC = () => {
  const { data, loading, error, refetch } =
    useFetch<{ id: number; name: string }>('/api/books');

  return (
    <div style={cardStyle}>
      <h2>📚 Books Widget</h2>

      {loading ? (
        <p>⏳ Loading...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>❌ Error: {error}</p>
      ) : (
        <ul>
          {data.map(book => (
            <li key={book.id}>{book.name}</li>
          ))}
        </ul>
      )}

      <button onClick={refetch}>🔄 Refetch</button>
    </div>
  );
};

// 3. Widget 2: Clubs
const ClubsWidget: React.FC = () => {
  const { data, loading, error, refetch } =
    useFetch<{ id: number; name: string }>('/api/clubs');

  return (
    <div style={cardStyle}>
      <h2>🎯 Clubs Widget</h2>

      {loading ? (
        <p>⏳ Loading...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>❌ Error: {error}</p>
      ) : (
        <ul>
          {data.map(club => (
            <li key={club.id}>{club.name}</li>
          ))}
        </ul>
      )}

      <button onClick={refetch}>🔄 Refetch</button>
    </div>
  );
};

// Shared card styling
const cardStyle: React.CSSProperties = {
  backgroundColor: 'white',
  padding: '20px',
  borderRadius: '12px',
  border: '1px solid #cbd5e1',
  textAlign: 'left',
  flex: 1,
  minWidth: '220px'
};

// 4. Main Workspace
export const Mod06_StudentWorkspace: React.FC = () => {
  return (
    <div style={{
      padding: '28px',
      backgroundColor: '#f1f5f9',
      borderRadius: '12px'
    }}>
      <h1 style={{ textAlign: 'center', color: '#0f172a' }}>
        🚀 Reusable useFetch Custom Hook
      </h1>

      <div style={{
        display: 'flex',
        gap: '20px',
        flexWrap: 'wrap'
      }}>
        <BooksWidget />
        <ClubsWidget />
      </div>
    </div>
  );
};
