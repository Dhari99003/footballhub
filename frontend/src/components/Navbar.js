import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>⚽ FootballHub</h2>
      <div>
        <Link style={styles.link} to="/">Home</Link>
        <Link style={styles.link} to="/matches">Matches</Link>
        <Link style={styles.link} to="/standings">Standings</Link>
        <Link style={styles.link} to="/teams">Teams</Link>
        <Link style={styles.link} to="/tournaments">Tournaments</Link>
        <Link style={styles.link} to="/players">Players</Link>
      </div>
    </nav>
  );
}

const styles = {
    nav: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 32px', backgroundColor: '#0d1530', borderBottom: '1px solid #1e3a6e', color: 'white' },
    logo: { color: '#4f9eff', margin: 0 },
    link: { color: '#94a3b8', marginLeft: '20px', textDecoration: 'none', fontWeight: '500', fontSize: '14px' }
};

export default Navbar;