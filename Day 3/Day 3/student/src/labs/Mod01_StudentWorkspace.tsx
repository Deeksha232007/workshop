

import React, { useState } from 'react';

export const Mod01_StudentWorkspace: React.FC = () => {

  const [page, setPage] = useState<'/' | '/movies' | '/snacks' | '*'>('/');

  const navItems = [
    { path: '/', label: 'Home', icon: '⌂' },
    { path: '/movies', label: 'Movies', icon: '▣' },
    { path: '/snacks', label: 'Snacks', icon: '🍿' },
    { path: '*', label: '404 Test', icon: '↗' }
  ] as const;

  const movies = [
    { name: 'Interstellar', genre: 'Sci-Fi • Adventure', time: '2h 49m', emoji: '🚀' },
    { name: 'Inception', genre: 'Action • Thriller', time: '2h 28m', emoji: '🌀' },
    { name: 'The Dark Knight', genre: 'Action • Drama', time: '2h 32m', emoji: '🦇' }
  ];

  const pageTitle =
    page === '/' ? 'Your Movie Escape.' :
      page === '/movies' ? 'Now Showing.' :
        page === '/snacks' ? 'Movie Munchies.' :
          'Lost in Space.';

  const container: React.CSSProperties = {
    minHeight: '570px',
    padding: '30px',
    background: 'linear-gradient(135deg, #101024, #1b1735, #101024)',
    borderRadius: '20px',
    color: '#f8fafc',
    fontFamily: 'Arial, sans-serif',
    boxSizing: 'border-box'
  };

  const navButton = (active: boolean): React.CSSProperties => ({
    padding: '11px 17px',
    borderRadius: '10px',
    border: active ? '1px solid #a78bfa' : '1px solid #373354',
    background: active ? '#7048d8' : '#211f38',
    color: 'white',
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: '13px',
    transition: '0.2s'
  });

  const card: React.CSSProperties = {
    background: '#211f38',
    border: '1px solid #393451',
    borderRadius: '15px',
    padding: '20px',
    marginTop: '14px'
  };

  return (
    <div style={container}>

      {/* HEADER */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '15px'
      }}>
        <div>
          <div style={{ color: '#c4a7ff', fontSize: '12px', letterSpacing: '3px' }}>
            ✦ THE CINEMA CLUB
          </div>
          <h1 style={{ fontSize: '25px', margin: '8px 0' }}>
            SCREEN<span style={{ color: '#a78bfa' }}>VERSE.</span>
          </h1>
        </div>

        <div style={{
          background: '#211f38',
          border: '1px solid #393451',
          borderRadius: '30px',
          padding: '10px 17px',
          fontSize: '12px',
          color: '#c4b5fd'
        }}>
          ● YOUR CINEMA EXPERIENCE
        </div>
      </div>

      {/* ADDRESS BAR */}
      <div style={{
        marginTop: '25px',
        background: '#0c0b19',
        border: '1px solid #373354',
        borderRadius: '9px',
        padding: '12px 16px',
        color: '#b9a8ed',
        fontSize: '13px'
      }}>
        🔒 cinema.app{page}
      </div>

      {/* NAVIGATION */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '9px',
        marginTop: '20px'
      }}>
        {navItems.map((item) => (
          <button
            key={item.path}
            onClick={() => setPage(item.path)}
            style={navButton(page === item.path)}
          >
            {item.icon} &nbsp; {item.label}
          </button>
        ))}
      </div>

      {/* MAIN CONTENT */}
      <div style={{
        marginTop: '30px',
        padding: '25px',
        background: 'linear-gradient(145deg, #24203e, #17152b)',
        borderRadius: '17px',
        border: '1px solid #393451',
        minHeight: '300px'
      }}>

        <div style={{
          fontSize: '11px',
          letterSpacing: '3px',
          color: '#a78bfa'
        }}>
          WELCOME TO SCREENVERSE
        </div>

        <h2 style={{
          fontSize: '32px',
          margin: '12px 0',
          color: '#ffffff'
        }}>
          {pageTitle}
        </h2>

        {/* HOME PAGE */}
        {page === '/' && (
          <div>
            <p style={{ color: '#b8b5cc', lineHeight: 1.7 }}>
              Lights down. Volume up. Your next unforgettable
              movie experience starts right here.
            </p>

            <div style={{
              marginTop: '25px',
              padding: '22px',
              borderRadius: '13px',
              background: 'linear-gradient(100deg, #6541bd, #a044a8)',
            }}>
              <div style={{ fontSize: '36px' }}>🎥</div>
              <h3 style={{ marginBottom: '5px' }}>Ready for the big screen?</h3>
              <p style={{ fontSize: '13px', color: '#eee0ff' }}>
                Discover movies worth watching.
              </p>
              <button
                onClick={() => setPage('/movies')}
                style={{
                  padding: '12px 20px',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#ffffff',
                  color: '#5632a1',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}
              >
                Explore Movies →
              </button>
            </div>
          </div>
        )}

        {/* MOVIES PAGE */}
        {page === '/movies' && (
          <div>
            <p style={{ color: '#b8b5cc' }}>
              Pick your next cinematic adventure.
            </p>

            {movies.map((movie, index) => (
              <div key={movie.name} style={{
                ...card,
                display: 'flex',
                alignItems: 'center',
                gap: '17px'
              }}>
                <div style={{
                  fontSize: '35px',
                  background: '#353052',
                  padding: '12px',
                  borderRadius: '12px'
                }}>
                  {movie.emoji}
                </div>
                <div>
                  <div style={{ color: '#ffffff', fontWeight: 'bold' }}>
                    0{index + 1}. {movie.name}
                  </div>
                  <p style={{
                    margin: '6px 0',
                    color: '#b8b5cc',
                    fontSize: '12px'
                  }}>
                    {movie.genre}
                  </p>
                  <span style={{ color: '#c4a7ff', fontSize: '12px' }}>
                    ⏱ {movie.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* SNACKS PAGE */}
        {page === '/snacks' && (
          <div>
            <p style={{ color: '#b8b5cc' }}>
              Because no movie is complete without snacks!
            </p>

            <div style={card}>
              <div style={{ fontSize: '38px' }}>🍿</div>
              <h3 style={{ margin: '10px 0' }}>Classic Butter Popcorn</h3>
              <span style={{ color: '#c4a7ff', fontSize: '21px', fontWeight: 'bold' }}>
                ₹150
              </span>
            </div>

            <div style={card}>
              <div style={{ fontSize: '38px' }}>🥤</div>
              <h3 style={{ margin: '10px 0' }}>Chilled Cold Drink</h3>
              <span style={{ color: '#c4a7ff', fontSize: '21px', fontWeight: 'bold' }}>
                ₹80
              </span>
            </div>
          </div>
        )}

        {/* 404 PAGE */}
        {page === '*' && (
          <div style={{ textAlign: 'center', padding: '25px 5px' }}>
            <div style={{ fontSize: '65px' }}>🌌</div>
            <h1 style={{ color: '#fb7185', fontSize: '42px' }}>
              404
            </h1>
            <h3>Page Not Found</h3>
            <p style={{ color: '#b8b5cc', lineHeight: 1.6 }}>
              Looks like this scene doesn't exist in our cinema!
            </p>
            <button
              onClick={() => setPage('/')}
              style={{
                padding: '13px 22px',
                background: '#7048d8',
                color: 'white',
                border: 'none',
                borderRadius: '9px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              ← Go Back Home
            </button>
          </div>
        )}

      </div>

      {/* FOOTER */}
      <div style={{
        textAlign: 'center',
        marginTop: '22px',
        color: '#85809f',
        fontSize: '11px',
        letterSpacing: '1px'
      }}>
        ✦ SCREENVERSE CINEMA • YOUR STORY BEGINS HERE ✦
      </div>

    </div>
  );
};
