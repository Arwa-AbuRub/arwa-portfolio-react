import React from 'react';
import '../App.css';
import securityIcon from '../assets/security-icon.png';

const About = () => {
    return (
        <section id="about" className="about">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">About Me</h2>
                    <p className="section-subtitle">Dedicated to cybersecurity excellence and innovation</p>
                </div>
                <div className="about-content">
                    <div className="about-text">
                        <p>
                            I am a Computer Science graduate from Effat University with a specialization in Cybersecurity, 
                            maintaining a strong academic record with a 3.65/4.0 GPA. My passion lies in protecting 
                            digital infrastructure and developing secure, innovative solutions.
                        </p>
                        <p>
                            With hands-on experience in IT operations and cybersecurity through my internship at STC Bank, 
                            I have developed expertise in monitoring systems, incident handling, and security analysis. 
                            I am fluent in English (IELTS 8.0/9.0) and proficient in multiple programming languages 
                            and cybersecurity tools.
                        </p>
                        <div className="about-stats">
                            <div className="stat">
                                <span className="stat-number">3.65</span>
                                <span className="stat-label">GPA</span>
                            </div>
                            <div className="stat">
                                <span className="stat-number">180</span>
                                <span className="stat-label">Internship Hours</span>
                            </div>
                            <div className="stat">
                                <span className="stat-number">8.0</span>
                                <span className="stat-label">IELTS Score</span>
                            </div>
                        </div>
                    </div>
                    <div className="about-image">
                        <div className="security-icon">
                            <img src={securityIcon} alt="Cybersecurity" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;

