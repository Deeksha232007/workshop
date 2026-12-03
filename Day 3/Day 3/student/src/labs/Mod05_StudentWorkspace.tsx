
import React, { useState } from 'react';

// 1. Define four possible UI states
type UiStatus = 'loading' | 'empty' | 'error' | 'success';

// 2. Sample scholarship data
const SCHOLARSHIPS = [
  {
    id: 1,
    name: 'NSP Scholarship',
    amount: '₹12,000',
    deadline: '30 December 2026',
    category: 'Government'
  },
  {
    id: 2,
    name: 'Pragati Scholarship',
    amount: '₹50,000',
    deadline: '15 January 2027',
    category: 'Education'
  },
  {
    id: 3,
    name: 'Post Matric Scholarship',
    amount: '₹3,200',
    deadline: '20 January 2027',
    category: 'State Government'
  }
];

// 3. Main Component
export const Mod05_StudentWorkspace: React.FC = () => {

  // ONE state variable for all four UI states
  const [status, setStatus] = useState<UiStatus>('success');

  // 4. Loading then success function
  const triggerLoadingThenSuccess = () => {
    setStatus('loading');

    setTimeout(() => {
      setStatus('success');
    }, 800);
  };

  return (
    <div style={{
      padding: '18px',
      border: '1px solid #cbd5e1',
      borderRadius: '12px',
      backgroundColor: '#ffffff',
      fontFamily: 'Arial'
    }}>

      <h2 style={{ color: '#1e293b' }}>
        🎓 Scholarship Notice Viewer
      </h2>

      <p style={{ color: '#64748b', fontSize: '14px' }}>
        Check available scholarships and application updates.
      </p>

      {/* 5. FOUR TEST BUTTONS */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
        marginBottom: '18px'
      }}>

        <button
          onClick={() => setStatus('loading')}
          style={{
            padding: '9px 12px',
            backgroundColor: status === 'loading' ? '#2563eb' : '#f1f5f9',
            color: status === 'loading' ? 'white' : '#334155',
            border: '1px solid #cbd5e1',
            borderRadius: '7px',
            cursor: 'pointer'
          }}
        >
          ⏳ Loading
        </button>

        <button
          onClick={() => setStatus('empty')}
          style={{
            padding: '9px 12px',
            backgroundColor: status === 'empty' ? '#7c3aed' : '#f1f5f9',
            color: status === 'empty' ? 'white' : '#334155',
            border: '1px solid #cbd5e1',
            borderRadius: '7px',
            cursor: 'pointer'
          }}
        >
          📭 Empty
        </button>

        <button
          onClick={() => setStatus('error')}
          style={{
            padding: '9px 12px',
            backgroundColor: status === 'error' ? '#dc2626' : '#fef2f2',
            color: status === 'error' ? 'white' : '#b91c1c',
            border: '1px solid #fecaca',
            borderRadius: '7px',
            cursor: 'pointer'
          }}
        >
          ❌ Error
        </button>

        <button
          onClick={triggerLoadingThenSuccess}
          style={{
            padding: '9px 12px',
            backgroundColor: status === 'success' ? '#16a34a' : '#f0fdf4',
            color: status === 'success' ? 'white' : '#15803d',
            border: '1px solid #bbf7d0',
            borderRadius: '7px',
            cursor: 'pointer'
          }}
        >
          ✅ Success
        </button>

      </div>

      {/* 6. LOADING STATE */}
      {status === 'loading' && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '12px'
        }}>
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              style={{
                padding: '16px',
                border: '1px solid #e2e8f0',
                borderRadius: '9px',
                backgroundColor: '#f8fafc'
              }}
            >
              <div style={{
                height: '15px',
                width: '60%',
                backgroundColor: '#cbd5e1',
                borderRadius: '4px',
                marginBottom: '12px'
              }} />

              <div style={{
                height: '12px',
                width: '85%',
                backgroundColor: '#e2e8f0',
                borderRadius: '4px',
                marginBottom: '10px'
              }} />

              <div style={{
                height: '12px',
                width: '45%',
                backgroundColor: '#e2e8f0',
                borderRadius: '4px'
              }} />
            </div>
          ))}
        </div>
      )}

      {/* 7. EMPTY STATE */}
      {status === 'empty' && (
        <div style={{
          textAlign: 'center',
          padding: '30px',
          backgroundColor: '#f8fafc',
          border: '1px dashed #cbd5e1',
          borderRadius: '10px'
        }}>
          <div style={{ fontSize: '35px' }}>📭</div>

          <h3>No Scholarships Available</h3>

          <p style={{ color: '#64748b', fontSize: '14px' }}>
            There are currently no scholarship notices.
            Please check again later!
          </p>
        </div>
      )}

      {/* 8. ERROR STATE */}
      {status === 'error' && (
        <div style={{
          textAlign: 'center',
          padding: '28px',
          backgroundColor: '#fef2f2',
          border: '1px solid #fecaca',
          borderRadius: '10px'
        }}>
          <div style={{ fontSize: '35px' }}>⚠️</div>

          <h3 style={{ color: '#991b1b' }}>
            Unable to Load Scholarships
          </h3>

          <p style={{ color: '#7f1d1d', fontSize: '14px' }}>
            Something went wrong. Please try again.
          </p>

          <button
            onClick={triggerLoadingThenSuccess}
            style={{
              padding: '9px 18px',
              backgroundColor: '#dc2626',
              color: 'white',
              border: 'none',
              borderRadius: '7px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            🔄 Retry
          </button>
        </div>
      )}

      {/* 9. SUCCESS STATE */}
      {status === 'success' && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '12px'
        }}>

          {SCHOLARSHIPS.map((scholarship) => (
            <div
              key={scholarship.id}
              style={{
                padding: '15px',
                backgroundColor: '#f0fdf4',
                border: '1px solid #bbf7d0',
                borderRadius: '10px'
              }}
            >
              <span style={{
                color: '#15803d',
                fontSize: '11px',
                fontWeight: 'bold'
              }}>
                AVAILABLE
              </span>

              <h3 style={{
                fontSize: '16px',
                color: '#1e293b'
              }}>
                🎓 {scholarship.name}
              </h3>

              <p style={{ fontSize: '13px', color: '#475569' }}>
                Category: {scholarship.category}
              </p>

              <p style={{ fontWeight: 'bold', color: '#16a34a' }}>
                Amount: {scholarship.amount}
              </p>

              <p style={{ fontSize: '13px', color: '#475569' }}>
                Deadline: {scholarship.deadline}
              </p>
            </div>
          ))}

        </div>
      )}

    </div>
  );
};
