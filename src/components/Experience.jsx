import React from 'react';
import '../App.css';

const Experience = () => {
    return (
        <section id="experience" className="experience">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Experience</h2>
                    <p className="section-subtitle">Professional journey and achievements</p>
                </div>
                <div className="experience-content">
                    <div className="timeline">
                        <div className="timeline-item">
                            <div className="timeline-marker"></div>
                            <div className="timeline-content">
                                <div className="experience-card">
                                    <div className="card-header">
                                        <h3>IT & Cybersecurity Intern</h3>
                                        <p className="company">STC Bank, Riyadh, Saudi Arabia</p>
                                        <p className="department">Service Management Department</p>
                                        <span className="duration">Summer 2024 (180 hours)</span>
                                    </div>
                                    <div className="responsibilities">
                                        <h4>Key Responsibilities & Projects:</h4>
                                        <ul>
                                            <li>Configured Dynatrace monitoring tools and analyzed performance data</li>
                                            <li>Developed categorized disk utilization reports for company servers</li>
                                            <li>Deployed and configured monitoring agents for enhanced system tracking</li>
                                            <li>Assisted in change management, incident handling, and asset configuration</li>
                                            <li>Participated in IT disaster recovery exercises</li>
                                        </ul>
                                    </div>
                                    <div className="achievements">
                                        <h4>Key Achievements:</h4>
                                        <ul>
                                            <li>Implemented solution for issue tracking in Dynatrace, improving response efficiency</li>
                                            <li>Created detailed disk utilization reports enabling proactive resource management</li>
                                            <li>Attended Cloud Conference Riyadh 2024</li>
                                            <li>Completed 180-hour cybersecurity & IT operations certification</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="timeline-item">
                            <div className="timeline-marker"></div>
                            <div className="timeline-content">
                                <div className="experience-card">
                                    <div className="card-header">
                                        <h3>Volunteer</h3>
                                        <p className="company">Qiyas, Effat University</p>
                                        <span className="duration">Jan 2022 – 2025</span>
                                    </div>
                                    <div className="responsibilities">
                                        <ul>
                                            <li>Assisted in organizing and facilitating examination sessions</li>
                                            <li>Provided support for standardized testing procedures</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;

