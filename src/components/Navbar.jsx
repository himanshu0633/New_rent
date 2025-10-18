import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from "react-router-dom";
import { FaUser, FaSignOutAlt, FaPlusCircle, FaHeart } from 'react-icons/fa';
import axios from 'axios';

export const Navbar = () => {
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/auth/check', { 
          withCredentials: true 
        });
        if (response.data.user) {
          setUser(response.data.user);
        }
      } catch (err) {
        console.error('Auth check failed:', err);
      }
    };
    checkAuth();
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:5000/api/auth/logout', {}, { 
        withCredentials: true 
      });
      setUser(null);
      navigate('/');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <NavLink to='/' className="logo">RENTSTATE</NavLink>
          
          {/* Mobile menu button */}
          <button 
            className="mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <NavLink 
            to='/' 
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>
          
          <NavLink 
            to='/properties' 
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            Properties
          </NavLink>
          
          <NavLink 
            to='/contact' 
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </NavLink>
          
          <NavLink 
            to='/about' 
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            About
          </NavLink>

          {user && (
            <NavLink 
              to='/wishlist' 
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              <FaHeart className="icon" /> Wishlist
            </NavLink>
          )}

          {user?.role === 'admin' && (
            <NavLink 
              to='/new-property' 
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              <FaPlusCircle className="icon" /> Add Property
            </NavLink>
          )}
        </div>

        <div className="auth-section">
          {user ? (
            <div className="user-dropdown">
              <button className="user-btn">
                <FaUser className="icon" /> {user.name || 'Profile'}
              </button>
              <div className="dropdown-content">
                <NavLink to="/profile" className="dropdown-link">
                  My Profile
                </NavLink>
                <button onClick={handleLogout} className="dropdown-link">
                  <FaSignOutAlt /> Logout
                </button>
              </div>
            </div>
          ) : (
            <>
              <NavLink to='/login' className="auth-link login">
                Sign In
              </NavLink>
              <NavLink to='/register' className="auth-link register">
                Register
              </NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};