import React from 'react';
import { data } from '../data/portfolioData';
import './styles/Skills.css';
const Skills = () => {
    const { skills } = data;
    const SkillCategory = ({ title, items }) => (
        <div className="skill-category">
            <h3>{title}</h3>
            <div className="skill-list">
                {items.map((skill, index) => (
                    <span key={index} className="skill-tag">{skill}</span>
                ))}
            </div>
        </div>
    );
    return (
        <section id="skills" className="skills-section">
            <h2>🛠️ Technical Skills</h2>
            <div className="skills-container">
                <SkillCategory title="Frontend Development" items={skills.frontend} />
                <SkillCategory title="Backend & Core Languages" items={skills.backend} />
                <SkillCategory title="Database & Version Control" items={[...skills.database, ...skills.tools.slice(0, 2)]} />
                <SkillCategory title="Design & Advanced Concepts" items={[...skills.tools.slice(2), ...skills.advanced]} />
            </div>
        </section>
    );
};
export default Skills;