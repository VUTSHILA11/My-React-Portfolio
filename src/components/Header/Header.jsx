import React, { useState, useEffect } from 'react';
import './header.css'

function Header() {

  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let scrollTimeout;

    const handleScroll = () => {
      setIsVisible(false);

      clearTimeout(scrollTimeout);
      
      scrollTimeout = setTimeout(() => {
        setIsVisible(true);
      }, 150);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);
  return (
    <div>
      <div className="header ${isVisible ? 'nav-visible' : 'nav-hidden'}">
        <div className="navBar">
          <h1>Vutshila Wayne Zaba</h1>
          <ul>
            <h2>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#resume">Resume</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </h2>
          </ul>
        </div>
      </div>
      
    </div>
  )
}

export default Header