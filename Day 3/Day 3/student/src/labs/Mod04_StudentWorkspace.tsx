
import React, { useState, useEffect } from 'react';

// 1. Shape of one bus
interface Bus {
  id: number;
  busNo: string;
  route: string;
  status: string;
  arrival: string;
}

// 2. Fake API (simulates backend)
const fakeFetchBuses = (
  shouldFail: boolean
): Promise<{ ok: boolean; status: number; json: () => Promise<Bus[]> }> =>
  new Promise((resolve) => {
    setTimeout(() => {
      if (shouldFail) {
        resolve({
          ok: false,
          status: 500,
          json: async () => []
        });
      } else {
        resolve({
          ok: true,
          status: 200,
          json: async () => [
            {
              id: 1,
              busNo: 'KA 05 AB 1234',
              route: 'Kengeri - SJBIT',
              status: 'On Time',
              arrival: '8:30 AM'
            },
            {
              id: 2,
              busNo: 'KA 05 CD 5678',
              route: 'RR Nagar - SJBIT',
              status: 'Delayed',
              arrival: '8:45 AM'
            },
            {
              id: 3,
              busNo: 'KA 05 EF 9012',
              route: 'Mysore Road - SJBIT',
              status: 'On Time',
              arrival: '9:00 AM'
            },
            {
              id: 4,
              busNo: 'KA 05 GH 3456',
              route: 'Vijayanagar - SJBIT',
              status: 'On Route',
              arrival: '9:15 AM'
            }
          ]
        });
      }
    }, 1000);
  });

// 3. Main Component
export const Mod04_StudentWorkspace: React.FC = () => {

  // Required 3 states
  const [buses, setBuses] = useState<Bus[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  // 4. Async function with try/catch/finally
  const fetchBuses = async (shouldFail = false) => {

    setLoading(true);
    setError('');

    try {
      // Send GET request
      const res = await fakeFetchBuses(shouldFail);

      // Check server response
      if (!res.ok) {
        throw new Error(`Server Error: HTTP ${res.status}`);
      }

      // Convert JSON into JavaScript data
      const data = await res.json();

      // Save bus data
      setBuses(data);

    } catch (err) {

      // Handle errors
      const message =
        err instanceof Error ? err.message : 'Something went wrong';

      setError(message);

    } finally {

      // Always stop loading
      setLoading(false);
    }
  };

  // 5. Fetch automatically when component loads
  useEffect(() => {
    fetchBuses(false);
  }, []);

  // 6. UI
  return (
    <div style={{
      padding: '20px',
      border: '1px solid #cbd5e1',
      borderRadius: '12px',
      backgroundColor: '#ffffff',
      fontFamily: 'Arial'
    }}>

      <h2 style={{ color: '#1e293b' }}>
        🚌 College Bus Status Dashboard
      </h2>

      <p style={{ color: '#64748b', fontSize: '14px' }}>
        Check live college bus information and arrival status.
      </p>

      {/* BUTTONS */}
      <div style={{
        display: 'flex',
        gap: '10px',
        flexWrap: 'wrap',
        marginBottom: '20px'
      }}>

        <button
          onClick={() => fetchBuses(false)}
          disabled={loading}
          style={{
            padding: '10px 16px',
            backgroundColor: '#2563eb',
            color: 'white',
            border: 'none',
            borderRadius: '7px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          🔄 Refresh Buses
        </button>

        <button
          onClick={() => fetchBuses(true)}
          disabled={loading}
          style={{
            padding: '10px 16px',
            backgroundColor: '#fee2e2',
            color: '#b91c1c',
            border: '1px solid #fca5a5',
            borderRadius: '7px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          💥 Test Error (500)
        </button>

      </div>

      {/* LOADING */}
      {loading && (
        <div style={{
          padding: '15px',
          backgroundColor: '#eff6ff',
          color: '#2563eb',
          borderRadius: '8px',
          fontWeight: 'bold'
        }}>
          ⏳ Fetching bus information... Please wait!
        </div>
      )}

      {/* ERROR */}
      {!loading && error && (
        <div style={{
          padding: '15px',
          backgroundColor: '#fef2f2',
          color: '#dc2626',
          borderRadius: '8px',
          fontWeight: 'bold'
        }}>
          ❌ {error}
          <p style={{ fontWeight: 'normal', fontSize: '13px' }}>
            Please try refreshing the bus information.
          </p>
        </div>
      )}

      {/* BUS LIST */}
      {!loading && !error && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '12px'
        }}>

          {buses.map((bus) => (
            <div
              key={bus.id}
              style={{
                padding: '15px',
                border: '1px solid #cbd5e1',
                borderRadius: '10px',
                backgroundColor: '#f8fafc'
              }}
            >
              <h3 style={{ color: '#1e293b', marginTop: 0 }}>
                🚌 {bus.busNo}
              </h3>

              <p>📍 {bus.route}</p>

              <p>
                🕒 Arrival: <strong>{bus.arrival}</strong>
              </p>

              <p style={{
                color: bus.status === 'Delayed' ? '#dc2626' : '#16a34a',
                fontWeight: 'bold'
              }}>
                Status: {bus.status}
              </p>
            </div>
          ))}

        </div>
      )}

    </div>
  );
};
