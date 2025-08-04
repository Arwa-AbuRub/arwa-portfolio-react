import React from 'react';
import '../App.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-text">
                        <p>&copy; 2025 Arwa Abu Rub. All rights reserved.</p>
                    </div>
                    <div className="footer-social">
                        <a href="mailto:Aroaburub33t@gmail.com" className="social-link">
                            <i className="fas fa-envelope"></i>
                        </a>
                        <a href="tel:+966549730804" className="social-link">
                            <i className="fas fa-phone"></i>
                        </a>
                        <a href="https://www.linkedin.com/in/arwa-abu-rub-3936b7306/" className="social-link">
                            <i className="fab fa-linkedin"></i>
                        </a>
                        <a href="https://github.com/Arwa-AbuRub" className="social-link">
                            <i className="fab fa-github"></i>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

