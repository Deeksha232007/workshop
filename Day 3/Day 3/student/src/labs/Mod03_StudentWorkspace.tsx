
import React, { useState } from 'react';

type AdminTab = 'overview' | 'books' | 'members';

const AdminLayout: React.FC<{
  activeTab: AdminTab;
  onSelect: (tab: AdminTab) => void;
  children: React.ReactNode;
}> = ({ activeTab, onSelect, children }) => {

  const [sidebarNote, setSidebarNote] = useState('Manage your library!');

  const urlMap: Record<AdminTab, string> = {
    overview: '/admin',
    books: '/admin/books',
    members: '/admin/members'
  };

  const menu = [
    { id: 'overview', label: '🏠 Overview' },
    { id: 'books', label: '📚 Books' },
    { id: 'members', label: '👥 Members' }
  ] as const;

  return (
    <div style={{
      border: '2px solid #1e293b',
      borderRadius: '12px',
      overflow: 'hidden',
      backgroundColor: 'white',
      fontFamily: 'Arial'
    }}>

      {/* TOP BAR */}
      <div style={{
        backgroundColor: '#1e293b',
        color: 'white',
        padding: '16px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '10px'
      }}>
        <strong>📚 Library Admin Panel</strong>

        <span style={{
          backgroundColor: '#334155',
          color: '#38bdf8',
          padding: '6px 12px',
          borderRadius: '6px',
          fontSize: '13px'
        }}>
          library.app{urlMap[activeTab]}
        </span>
      </div>

      {/* SIDEBAR + OUTLET */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '200px minmax(0, 1fr)',
        minHeight: '300px'
      }}>

        {/* SIDEBAR */}
        <div style={{
          backgroundColor: '#f1f5f9',
          padding: '15px',
          borderRight: '1px solid #cbd5e1',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }}>

          <strong style={{ fontSize: '12px', color: '#64748b' }}>
            ADMIN MENU
          </strong>

          {menu.map(item => (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              style={{
                padding: '11px',
                textAlign: 'left',
                borderRadius: '7px',
                cursor: 'pointer',
                border: activeTab === item.id
                  ? '2px solid #2563eb'
                  : '1px solid #cbd5e1',
                backgroundColor: activeTab === item.id
                  ? '#2563eb'
                  : 'white',
                color: activeTab === item.id ? 'white' : '#334155',
                fontWeight: 'bold'
              }}
            >
              {item.label}
            </button>
          ))}

          {/* PERSISTENT SIDEBAR NOTE */}
          <div style={{
            marginTop: '15px',
            borderTop: '1px dashed #94a3b8',
            paddingTop: '12px'
          }}>
            <label style={{ fontSize: '12px', fontWeight: 'bold' }}>
              Sticky Note:
            </label>

            <input
              value={sidebarNote}
              onChange={(e) => setSidebarNote(e.target.value)}
              style={{
                width: '100%',
                boxSizing: 'border-box',
                padding: '7px',
                marginTop: '6px',
                border: '1px solid #cbd5e1',
                borderRadius: '5px'
              }}
            />
          </div>
        </div>

        {/* OUTLET / CHILDREN SLOT */}
        <div style={{
          padding: '20px',
          backgroundColor: '#ffffff'
        }}>
          <div style={{
            color: '#16a34a',
            fontWeight: 'bold',
            fontSize: '12px',
            marginBottom: '12px'
          }}>
            INSIDE OUTLET — ONLY THIS AREA CHANGES
          </div>

          {children}
        </div>

      </div>
    </div>
  );
};


// MAIN APPLICATION
export const Mod03_StudentWorkspace: React.FC = () => {

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');

  return (
    <AdminLayout
      activeTab={activeTab}
      onSelect={setActiveTab}
    >

      {/* OVERVIEW PAGE */}
      {activeTab === 'overview' && (
        <div style={{
          backgroundColor: '#eff6ff',
          padding: '20px',
          borderRadius: '10px',
          border: '1px solid #bfdbfe'
        }}>
          <h2>🏠 Library Overview</h2>
          <p>Welcome to the Library Admin Dashboard!</p>

          <h3>Library Statistics</h3>
          <p>📚 Total Books: 1,250</p>
          <p>👥 Registered Members: 320</p>
          <p>📖 Books Issued: 85</p>
        </div>
      )}

      {/* BOOKS PAGE */}
      {activeTab === 'books' && (
        <div style={{
          backgroundColor: '#f0fdf4',
          padding: '20px',
          borderRadius: '10px',
          border: '1px solid #bbf7d0'
        }}>
          <h2>📚 Books Management</h2>
          <p>Manage all available library books.</p>

          <ul>
            <li>Clean Code — Robert C. Martin</li>
            <li>Atomic Habits — James Clear</li>
            <li>The Alchemist — Paulo Coelho</li>
            <li>Introduction to Algorithms</li>
          </ul>
        </div>
      )}

      {/* MEMBERS PAGE */}
      {activeTab === 'members' && (
        <div style={{
          backgroundColor: '#faf5ff',
          padding: '20px',
          borderRadius: '10px',
          border: '1px solid #e9d5ff'
        }}>
          <h2>👥 Library Members</h2>
          <p>Manage registered library members.</p>

          <ul>
            <li>Rahul — Member ID: 101</li>
            <li>Priya — Member ID: 102</li>
            <li>Ananya — Member ID: 103</li>
            <li>Arjun — Member ID: 104</li>
          </ul>
        </div>
      )}

    </AdminLayout>
  );
};
