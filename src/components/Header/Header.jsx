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
      <div className="header">
        <div className="navBar">
          <h1>Vutshila Wayne Zaba</h1>
          <ul>
            <h2>
              <li><a href="#Home">Home</a></li>
              <li className="dropdown">
                <a href="#About">About <span className="arrow">&#9662;</span></a>
                <ul class="dropdown-menu">
                  <li><a href="#Resume">Resume</a></li>
                  <li><a href="#Skills">Skills <span className="side-arrow">&#9656;</span></a>
                    <ul className="side-dropdown-menu">
                      <li><a href="#Major"> Major Skills</a></li>
                      <li><a href="#PL">Programming Languages</a></li>
                      <li><a href="#Frontend">Frontend Technologies</a></li>
                      <li><a href="#BackData">Backend and Database</a></li>
                      <li><a href="#Tools">Tools</a></li>
                    </ul>
                  </li>
                  <li><a href="#Projects">Projects</a></li>
                </ul>
              </li>
              <li><a href="#Contact">Contact</a></li>
            </h2>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Header