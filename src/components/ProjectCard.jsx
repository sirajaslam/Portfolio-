import { FiArrowUpRight } from 'react-icons/fi';
import VideoGallery from './VideoGallery';

export default function ProjectCard({ project, index }) {
  const href = project.codeUrl || project.liveUrl;
  const linkLabel = project.codeUrl ? 'View on GitHub' : 'View project';
  const content = (
    <>
      {project.category === 'Video' ? (
        <VideoGallery project={project} index={index} />
      ) : (
        <div className={'art art' + (index % 4)}>
          {project.image ? <img src={project.image} alt={project.name} loading="lazy" /> : (
            <><span aria-hidden="true">{project.symbol}</span><small>PROJECT MEDIA PLACEHOLDER</small></>
          )}
        </div>
      )}
      <div className="projectmeta">
        <small>{project.category}</small>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        {href && project.category !== 'Video' && (
          <span className="project-cta">{linkLabel} <FiArrowUpRight aria-hidden="true" /></span>
        )}
        {!href && project.category === 'Development' && (
          <small className="project-pending">Repository link not available yet</small>
        )}
      </div>
    </>
  );

  return (
    <article>
      {href && project.category !== 'Video' ? (
        <a className="project-card-link" href={href} target="_blank" rel="noopener noreferrer"
          aria-label={project.name + ' — ' + linkLabel + ' (opens in a new tab)'}>
          {content}
        </a>
      ) : content}
      {project.category === 'Video' && href && (
        <div className="project-links">
          <a href={href} target="_blank" rel="noopener noreferrer">{linkLabel}</a>
        </div>
      )}
      {project.codeUrl && project.liveUrl && (
        <div className="project-links">
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">View live project</a>
        </div>
      )}
    </article>
  );
}
