import { education } from '../data/education';

export default function Education() {
  return (
    <div id="education">
      <h3 className="sub">Education</h3>
      {education.map((entry) => (
        <div className="timeline" key={entry.qualification}>
          <div><h3>{entry.qualification}</h3><p>{entry.institution}</p></div>
          {entry.dates && <small>{entry.dates}</small>}
        </div>
      ))}
    </div>
  );
}
