import React from 'react';
import '../App.css';

const Education = () => {
    return (
        <section id="education" className="education">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Education</h2>
                    <p className="section-subtitle">Academic foundation in computer science and cybersecurity</p>
                </div>
                <div className="education-content">
                    <div className="education-card">
                        <div className="card-header">
                            <div className="university-info">
                                <h3>Effat University</h3>
                                <p className="degree">Bachelor of Science: Computer Science</p>
                                <p className="specialization">Specialization: Cybersecurity</p>
                            </div>
                            <div className="education-meta">
                                <span className="duration">2021 – 2025</span>
                                <span className="gpa">GPA: 3.65/4.0</span>
                            </div>
                        </div>
                        <div className="coursework">
                            <h4>Relevant Coursework</h4>
                            <div className="course-grid">
                                <span className="course-tag">Data Structures & Algorithms</span>
                                <span className="course-tag">Computer Architecture</span>
                                <span className="course-tag">Operating Systems</span>
                                <span className="course-tag">Web & Database Security</span>
                                <span className="course-tag">Penetration Testing</span>
                                <span className="course-tag">Computer Networks Security</span>
                                <span className="course-tag">Artificial Intelligence</span>
                                <span className="course-tag">Data Science</span>
                                <span className="course-tag">Software Engineering</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Education;

