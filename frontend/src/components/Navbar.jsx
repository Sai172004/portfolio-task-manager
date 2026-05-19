import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogoutClick = () => {
    onLogout();
    navigate('/');
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="navbar-brand">PortfolioManager</Link>
        <ul className="nav-links">
          <li>
            <Link to="/" className={isActive('/')}>Home</Link>
          </li>
          <li>
            <Link to="/portfolio" className={isActive('/portfolio')}>Portfolio</Link>
          </li>
          {user ? (
            <>
              <li>
                <Link to="/dashboard" className={isActive('/dashboard')}>Dashboard</Link>
              </li>
              <li>
                <button onClick={handleLogoutClick} className="btn btn-danger" style={{ padding: '0.4rem 1rem' }}>
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/login" className={isActive('/login')}>Login</Link>
              </li>
              <li>
                <Link to="/register" className={isActive('/register')}>Register</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
