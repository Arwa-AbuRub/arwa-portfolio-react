import React from 'react';
import '../App.css';

const Certifications = () => {
    return (
        <section id="certifications" className="certifications">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Certifications</h2>
                    <p className="section-subtitle">Professional credentials and achievements</p>
                </div>
                <div className="cert-grid">
                    <div className="cert-card">
                        <div className="cert-icon">
                            <i className="fas fa-chart-bar"></i>
                        </div>
                        <h3>Data Mining & Innovation Specialization</h3>
                        <p>Data mining techniques and innovative applications</p>
                    </div>

                    <div className="cert-card">
                        <div className="cert-icon">
                            <i className="fas fa-lock"></i>
                        </div>
                        <h3>CompTIA Security+</h3>
                        <p className="status">In Progress</p>
                        <p>Industry-standard cybersecurity certification</p>
                    </div>

                    <div className="cert-card">
                        <div className="cert-icon">
                            <i className="fas fa-language"></i>
                        </div>
                        <h3>IELTS (8.0/9.0)</h3>
                        <p>English language proficiency certification</p>
                    </div>

                    <div className="cert-card">
                        <div className="cert-icon">
                            <i className="fas fa-building"></i>
                        </div>
                        <h3>STC Bank Cybersecurity Internship Certificate</h3>
                        <p>180 hours of practical cybersecurity experience</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Certifications;

