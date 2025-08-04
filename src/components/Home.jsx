import React from 'react';
import '../App.css';
import profileImg from '../assets/profile.png';

const Home = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-container">
                <div className="hero-content">
                    <div className="hero-text">
                        <h1 className="hero-title">
                            <span className="gradient-text">Arwa Abu Rub</span>
                        </h1>
                        <h2 className="hero-subtitle">Cybersecurity & Computer Science Professional</h2>
                        <p className="hero-description">
                            Passionate about securing digital landscapes and developing innovative solutions. 
                            A new holder of a bachelor's degree in Computer Science with a focus on Cybersecurity at Effat University. 
                            A 2025 spring graduate.
                        </p>
                        <div className="hero-buttons">
                            <a href="#contact" className="btn btn-primary">Get In Touch</a>
                            <a href="#about" className="btn btn-secondary">Learn More</a>
                        </div>
                        <div className="hero-social">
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
                    <div className="hero-image">
                        <div className="image-container">
                            <img src={profileImg} alt="Arwa Abu Rub" className="profile-img"/>
                            <div className="image-bg"></div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="hero-bg"></div>
        </section>
    );
};

export default Home;

