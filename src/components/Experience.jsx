import { experience } from '../data/experience';

export default function Experience() {
  return (
    <div id="experience">
      <h3 className="sub">Experience</h3>
      {experience.map((job) => (
        <div className="timeline" key={job.role}>
          <div>
            <h3>{job.role}</h3>
            <p>{job.company}</p>
            {job.dates && <small>{job.dates}</small>}
          </div>
          <p>{job.description}</p>
        </div>
      ))}
    </div>
  );
}
