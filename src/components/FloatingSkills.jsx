import { profile } from '../data/profile';
import { skills } from '../data/skills';
import SkillIcon from './SkillIcon';

export default function FloatingSkills() {
  const featured = skills.filter((skill) => skill.featured);
  return (
    <div className="orbit intro">
      <img src={profile.photo} alt={profile.name} width={720} height={720} />
      {featured.map((skill, index) => {
        const angle = (index * 2 * Math.PI) / featured.length;
        return (
          <div className="float" key={skill.name} title={skill.name}
            style={{
              '--x': 50 + 43 * Math.cos(angle) + '%',
              '--y': 50 + 43 * Math.sin(angle) + '%',
              '--delay': index * 0.37 + 's',
            }}>
            <SkillIcon skill={skill} />
            <small>{skill.name}</small>
          </div>
        );
      })}
    </div>
  );
}
