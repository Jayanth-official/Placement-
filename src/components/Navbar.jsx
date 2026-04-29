import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="glass" style={{
      margin: '20px',
      padding: '15px 30px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'sticky',
      top: '20px',
      zIndex: 1000
    }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: 'var(--primary)' }}>
        <GraduationCap size={32} />
        <span style={{ fontWeight: '800', fontSize: '1.2rem', color: 'var(--text-main)' }}>CPMS</span>
      </Link>

      <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/practice" className="nav-link">Practice</Link>
        <Link to="/resume-builder" className="nav-link">Build Resume</Link>
        <Link to="/dashboard" className="nav-link">Dashboard</Link>
        <Link to="/admin" className="nav-link">Admin</Link>
        <Link to="/login" className="btn-primary" style={{ padding: '8px 20px' }}>Login</Link>
      </div>
    </nav>
  );
};

export default Navbar;
