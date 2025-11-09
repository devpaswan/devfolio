import React from 'react';
import { data } from '../data/portfolioData';
import './styles/Projects.css';
const ProjectCard = ({ project }) => (
    <div className="project-card">
        <h3>{project.name}</h3>
        <p className="project-tech">{project.techStack}</p>
        <p className="project-description">{project.description}</p>
        <div className="project-links">
            <a href={`#project-details-${project.id}`} className="project-link primary">Case Study</a>
            <a href={project.liveDemoLink} target="_blank" rel="noopener noreferrer" className="project-link secondary">Live Demo</a>
            <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="project-link tertiary">GitHub</a>
        </div>
    </div>
);
const Projects = () => {
    return (
        <section id="projects" className="projects-section">
            <h2>⭐ Featured Projects</h2>
            <div className="projects-grid">
                {data.projects.map((project, index) => (
                    <ProjectCard key={index} project={project} />
                ))}
            </div>
            <p className="projects-note">
                See the code for these projects and more on my GitHub profile.
            </p>
        </section>
    );
};
export default Projects;