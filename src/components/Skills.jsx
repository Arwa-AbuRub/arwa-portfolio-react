import React, { useEffect } from 'react';
import '../App.css';

const Skills = () => {
    useEffect(() => {
        // Animate skill bars when component mounts
        const skillBars = document.querySelectorAll('.skill-progress');
        skillBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            setTimeout(() => {
                bar.style.width = width + '%';
            }, 500);
        });
    }, []);

    return (
        <section id="skills" className="skills">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Skills & Expertise</h2>
                    <p className="section-subtitle">Technical proficiencies and professional capabilities</p>
                </div>
                <div className="skills-content">
                    <div className="skill-category">
                        <h3><i className="fas fa-code"></i> Programming Languages</h3>
                        <div className="skill-list">
                            <div className="skill-item">
                                <span className="skill-name">Python</span>
                                <div className="skill-bar">
                                    <div className="skill-progress" data-width="90"></div>
                                </div>
                            </div>
                            <div className="skill-item">
                                <span className="skill-name">Java</span>
                                <div className="skill-bar">
                                    <div className="skill-progress" data-width="85"></div>
                                </div>
                            </div>
                            <div className="skill-item">
                                <span className="skill-name">C++</span>
                                <div className="skill-bar">
                                    <div className="skill-progress" data-width="80"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="skill-category">
                        <h3><i className="fas fa-globe"></i> Web Development</h3>
                        <div className="skill-list">
                            <div className="skill-item">
                                <span className="skill-name">HTML/CSS</span>
                                <div className="skill-bar">
                                    <div className="skill-progress" data-width="95"></div>
                                </div>
                            </div>
                            <div className="skill-item">
                                <span className="skill-name">JavaScript</span>
                                <div className="skill-bar">
                                    <div className="skill-progress" data-width="85"></div>
                                </div>
                            </div>
                            <div className="skill-item">
                                <span className="skill-name">React.js</span>
                                <div className="skill-bar">
                                    <div className="skill-progress" data-width="80"></div>
                                </div>
                            </div>
                            <div className="skill-item">
                                <span className="skill-name">Node.js</span>
                                <div className="skill-bar">
                                    <div className="skill-progress" data-width="75"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="skill-category">
                        <h3><i className="fas fa-shield-alt"></i> Cybersecurity Tools</h3>
                        <div className="tool-grid">
                            <div className="tool-item">
                                <i className="fas fa-bug"></i>
                                <span>Burp Suite</span>
                            </div>
                            <div className="tool-item">
                                <i className="fab fa-linux"></i>
                                <span>Kali Linux</span>
                            </div>
                            <div className="tool-item">
                                <i className="fas fa-search"></i>
                                <span>OpenVAS</span>
                            </div>
                            <div className="tool-item">
                                <i className="fas fa-crosshairs"></i>
                                <span>Metasploit</span>
                            </div>
                            <div className="tool-item">
                                <i className="fas fa-network-wired"></i>
                                <span>Wireshark</span>
                            </div>
                            <div className="tool-item">
                                <i className="fas fa-radar"></i>
                                <span>Nmap</span>
                            </div>
                            <div className="tool-item">
                                <i className="fas fa-shield-virus"></i>
                                <span>OWASP</span>
                            </div>
                            <div className="tool-item">
                                <i className="fas fa-database"></i>
                                <span>SQLMap</span>
                            </div>
                        </div>
                    </div>

                    <div className="skill-category">
                        <h3><i className="fas fa-chart-line"></i> Monitoring & Analysis</h3>
                        <div className="tool-grid">
                            <div className="tool-item">
                                <i className="fas fa-tachometer-alt"></i>
                                <span>Dynatrace</span>
                            </div>
                            <div className="tool-item">
                                <i className="fas fa-mail-bulk"></i>
                                <span>Postman</span>
                            </div>
                            <div className="tool-item">
                                <i className="fas fa-file-alt"></i>
                                <span>Log Analysis</span>
                            </div>
                            <div className="tool-item">
                                <i className="fas fa-hdd"></i>
                                <span>Disk Monitoring</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;

