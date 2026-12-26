'use client';

import { useState } from 'react';
import { categories, projects } from '../data/projects';
import ProjectCard from './ProjectCard';

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const visible = projects.filter((project) => filter === 'All' || project.category === filter);

  return (
    <section id="work">
      <div className="eyebrow">01 / PORTFOLIO</div>
      <h2>Selected <em>work.</em></h2>
      <div className="filters" role="group" aria-label="Filter projects">
        {categories.map((category) => (
          <button type="button" key={category} aria-pressed={filter === category}
            onClick={() => setFilter(category)}>{category}</button>
        ))}
      </div>
      <div className="projects">
        {visible.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
      </div>
      {visible.length === 0 && <p>No projects in this category yet.</p>}
    </section>
  );
}
