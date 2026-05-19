import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="card text-center" style={{ marginTop: '3rem', padding: '4rem 2rem' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'var(--primary-color)' }}>
        Welcome to PortfolioManager
      </h1>
      <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 2rem auto' }}>
        A complete Full Stack Web Application that helps you manage your tasks effectively while showcasing your personal portfolio.
      </p>
      
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <Link to="/register" className="btn">Get Started</Link>
        <Link to="/portfolio" className="btn" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', color: 'var(--text-main)' }}>
          View Portfolio
        </Link>
      </div>
    </div>
  );
};

export default Home;
