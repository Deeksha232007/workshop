
import React, { useState, useEffect } from 'react';

// ==========================================
// 1. BOOK TYPE
// ==========================================

interface Book {
  id: number;
  title: string;
  author: string;
  status: 'available' | 'borrowed';
  description: string;
}

const books: Book[] = [
  {
    id: 1,
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    status: 'available',
    description: 'Learn how people think about money, saving and investing.'
  },
  {
    id: 2,
    title: 'Atomic Habits',
    author: 'James Clear',
    status: 'borrowed',
    description: 'Learn how small habits can create remarkable results.'
  },
  {
    id: 3,
    title: 'Clean Code',
    author: 'Robert C. Martin',
    status: 'available',
    description: 'A practical guide to writing clean and maintainable code.'
  }
];

// ==========================================
// 2. REUSABLE BADGE COMPONENT
// ==========================================

type BadgeStatus = 'available' | 'borrowed';

interface BadgeProps {
  status: BadgeStatus;
}

const Badge: React.FC<BadgeProps> = ({ status }) => {

  const colors = {
    available: {
      background: '#dcfce7',
      color: '#15803d',
      text: 'Available'
    },
    borrowed: {
      background: '#fee2e2',
      color: '#dc2626',
      text: 'Borrowed'
    }
  };

  const style = colors[status];

  return (
    <span
      style={{
        backgroundColor: style.background,
        color: style.color,
        padding: '6px 12px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: 'bold'
      }}
    >
      {style.text}
    </span>
  );
};

// ==========================================
// 3. REUSABLE MODAL COMPONENT
// ==========================================

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children
}) => {

  // Escape key support
  useEffect(() => {

    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    // Cleanup event listener
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };

  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0,0,0,0.65)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        zIndex: 1000
      }}
    >

      {/* Inner Modal Box */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'white',
          padding: '28px',
          borderRadius: '16px',
          width: '100%',
          maxWidth: '420px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
        }}
      >

        {children}

        <button
          onClick={onClose}
          style={{
            width: '100%',
            marginTop: '20px',
            padding: '12px',
            backgroundColor: '#2563eb',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          Close
        </button>

      </div>
    </div>
  );
};

// ==========================================
// 4. MAIN LIBRARY COMPONENT
// ==========================================

export const Mod09_StudentWorkspace: React.FC = () => {

  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const openModal = (book: Book) => {
    setSelectedBook(book);
  };

  const closeModal = () => {
    setSelectedBook(null);
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f1f5f9',
      padding: '28px'
    }}>

      <div style={{ maxWidth: '900px', margin: 'auto' }}>

        <h1 style={{
          textAlign: 'center',
          color: '#0f172a',
          fontSize: '28px'
        }}>
          📚 Library Book Borrow
        </h1>

        <p style={{
          textAlign: 'center',
          color: '#64748b',
          marginBottom: '28px'
        }}>
          Explore books and check their borrowing details.
        </p>

        {/* Book Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
          gap: '20px'
        }}>

          {books.map(book => (

            <div
              key={book.id}
              style={{
                backgroundColor: 'white',
                padding: '22px',
                borderRadius: '14px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
              }}
            >

              <div style={{ fontSize: '38px', marginBottom: '12px' }}>
                📖
              </div>

              <h2 style={{
                fontSize: '18px',
                color: '#0f172a',
                marginBottom: '6px'
              }}>
                {book.title}
              </h2>

              <p style={{
                color: '#64748b',
                fontSize: '14px',
                marginBottom: '16px'
              }}>
                By {book.author}
              </p>

              <Badge status={book.status} />

              <button
                onClick={() => openModal(book)}
                style={{
                  display: 'block',
                  width: '100%',
                  marginTop: '20px',
                  padding: '11px',
                  backgroundColor: '#2563eb',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}
              >
                Borrow Details
              </button>

            </div>

          ))}

        </div>

        {/* Modal */}
        <Modal
          isOpen={selectedBook !== null}
          onClose={closeModal}
        >

          {selectedBook && (
            <>
              <div style={{ fontSize: '40px' }}>📚</div>

              <h2 style={{
                color: '#0f172a',
                fontSize: '22px',
                marginTop: '10px'
              }}>
                {selectedBook.title}
              </h2>

              <p style={{ color: '#64748b' }}>
                Author: {selectedBook.author}
              </p>

              <div style={{ margin: '16px 0' }}>
                <Badge status={selectedBook.status} />
              </div>

              <p style={{
                color: '#475569',
                lineHeight: 1.6
              }}>
                {selectedBook.description}
              </p>

              {selectedBook.status === 'available' ? (
                <p style={{ color: '#15803d', fontWeight: 'bold' }}>
                  ✅ This book is available for borrowing!
                </p>
              ) : (
                <p style={{ color: '#dc2626', fontWeight: 'bold' }}>
                  ❌ This book has already been borrowed.
                </p>
              )}
            </>
          )}

        </Modal>

      </div>
    </div>
  );
};
