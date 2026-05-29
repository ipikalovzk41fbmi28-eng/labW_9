import React, { useState } from 'react';
import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import './ProjectsPage.css';

function ProjectsPage() {
  const [query, setQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("all");

  const filteredProjects = projects
    .filter(p => selectedTag === "all" || p.tags.includes(selectedTag))
    .filter(p => p.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="projects-page-container">
      <h2>Мої розробки</h2>
      
      <div className="filter-panel">
        <input 
          type="text" 
          value={query} 
          onChange={e => setQuery(e.target.value)} 
          placeholder="Пошук за назвою..." 
          className="search-input"
        />

        <select 
          value={selectedTag} 
          onChange={e => setSelectedTag(e.target.value)} 
          className="filter-select"
        >
          <option value="all">Усі технології</option>
          <option value="python">Python</option>
          <option value="js">JavaScript</option>
          <option value="sql">SQL</option>
        </select>
      </div>

      <div className="project-grid">
        {filteredProjects.length > 0 ? (
          filteredProjects.map(p => <ProjectCard key={p.id} {...p} />)
        ) : (
          <p className="no-results">Проєктів за такими критеріями не знайдено.</p>
        )}
      </div>
    </div>
  );
}

export default ProjectsPage;