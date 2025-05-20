import React, { useEffect, useState, useRef } from 'react';
import Modal from './Modal';
import InputForm from './InputForm';
import { NavLink } from 'react-router-dom';
import'./Navbar.css'


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [showProfilePopup, setShowProfilePopup] = useState(false);
  const profileRef = useRef(null);

  let token = localStorage.getItem('token');
  const [isLogin, setIsLogin] = useState(token ? false : true);
  let user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    setIsLogin(token ? false : true);
  }, [token]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfilePopup(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const checkLogin = () => {
    if (token) {
      setShowProfilePopup((prev) => !prev);
    } else {
      setIsOpen(true);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLogin(true);
    setShowProfilePopup(false);
  };

  return (
    <div >
      <header  style={{ backgroundColor: 'rgb(9, 151, 37)',padding: '0.5rem' }}>
        <h2 style={{color:'rgb(194, 255, 177)'}}>HerBora</h2>

        <button
          className="navbar-toggler"
          onClick={() => setShowSidebar(!showSidebar)}
        >
          ☰
        </button>

        <ul className={`nav-links ${showSidebar ? 'show' : ''}`}>
          <li><NavLink to="/">Home</NavLink></li>
          <li onClick={() => isLogin && setIsOpen(true)}>
            <NavLink to={!isLogin ? "/candease" : "#"}>CandyCure</NavLink>
          </li>
          <li onClick={() => isLogin && setIsOpen(true)}>
            <NavLink to={!isLogin ? "/diy" : "#"}>DIY</NavLink>
          </li>
          <li onClick={() => isLogin && setIsOpen(true)}>
            <NavLink to={!isLogin ? "/products" : "#"}>Products</NavLink>
          </li>
          <li onClick={() => isLogin && setIsOpen(true)}>
            <NavLink to={!isLogin ? "/together" : "#"}>Together</NavLink>
          </li>

          <li ref={profileRef} className="profile-section" onClick={checkLogin}>
            <p className="login">{isLogin ? 'Login' : 'Profile ▼'}</p>
            {showProfilePopup && (
              <div className="profile-popup">
                <p>{user?.email}</p>
                <button onClick={handleLogout}>Logout</button>
              </div>
            )}
          </li>
        </ul>
      </header>

      {isOpen && (
        <Modal onClose={() => setIsOpen(false)}>
          <InputForm setIsOpen={() => setIsOpen(false)} />
        </Modal>
      )}
    </div>
  );
}
