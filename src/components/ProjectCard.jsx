import React from 'react';

function ProjectCard({ title, tags, year }) {
  return (
    <article style={{ 
      border: '1px solid #e5e5e5', 
      padding: '20px', 
      borderRadius: '8px', 
      background: '#fff',
      width: '100%'
    }}>
      <h3 style={{ margin: '0 0 10px 0', fontSize: '1.3rem' }}>{title}</h3>
      <p style={{ margin: '0 0 5px 0', color: '#555' }}>
        <strong>Технології:</strong> {tags.join(", ")}
      </p>
      <span style={{ fontSize: '0.9rem', color: '#95a5a6' }}>
        <strong>Рік:</strong> {year}
      </span>
    </article>
  );
}

export default ProjectCard;