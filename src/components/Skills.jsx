import { skills } from '../data/skills';
import SkillIcon from './SkillIcon';

export default function Skills() {
  return (
    <div id="skills">
      <h3 className="sub">Tools &amp; technologies</h3>
      <div className="skills">
        {skills.map((skill) => (
          <span className="skill-pill" key={skill.name}>
            <SkillIcon skill={skill} /> {skill.name}
          </span>
        ))}
      </div>
    </div>
  );
}
