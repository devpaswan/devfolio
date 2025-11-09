import React from 'react';
import { data } from '../data/portfolioData';
import './styles/Experience.css';
const Experience = () => {
    const { experience, education } = data;
    return (
        <section id="experience" className="experience-section">
            <h2>💼 Professional Journey</h2>
            <div className="education-info">
                <h3>🎓 Education</h3>
                <p className="degree">{education.degree}</p>
                <p className="institute">{education.institute}</p>
                <span className="dates">{education.dates}</span>
            </div>
            <h3>💻 Experience</h3>
            <div className="timeline-container">
                {experience.map((job, index) => (
                    <div key={index} className="timeline-item">
                        <div className="timeline-dot"></div>
                        <div className="timeline-content">
                            <span className="job-dates">{job.dates}</span>
                            <h3>{job.title}</h3>
                            <h4>{job.company}</h4>
                            <ul>
                                {job.details.map((detail, i) => (
                                    <li key={i}>{detail}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
export default Experience;