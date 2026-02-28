import React from 'react'
import './Header.css';

function Header() {
  return (
       <div className="header">
        <div className="container">
            <div className="header-container">
                <img src="/src/assets/logo.png" alt="Logo" />
                <nav>
                    <a href="/">Home</a>
                    <a href="/about">About</a>
                    <a href="/contact">Contact</a>
                    <a href="/login">Login</a>
                </nav>
                <button className="sign-up-btn">Sign Up</button>
            </div>
        </div>
       </div>  )
}

export default Header