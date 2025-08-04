import React, { useState } from 'react';
import '../App.css';

const Navigation = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <nav className="navbar">
            <div className="nav-container">
                <div className="nav-logo">
                    <span>Arwa Abu Rub</span>
                </div>
                <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`} id="nav-menu">
                    <a href="#home" className="nav-link">Home</a>
                    <a href="#about" className="nav-link">About</a>
                    <a href="#education" className="nav-link">Education</a>
                    <a href="#skills" className="nav-link">Skills</a>
                    <a href="#experience" className="nav-link">Experience</a>
                    <a href="#certifications" className="nav-link">Certifications</a>
                    <a href="#contact" className="nav-link">Contact</a>
                </div>
                <div className="nav-toggle" id="nav-toggle" onClick={toggleMenu}>
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;

