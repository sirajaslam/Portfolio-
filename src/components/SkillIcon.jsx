export default function SkillIcon({ skill }) {
  const { Icon, text, color } = skill;
  return Icon
    ? <Icon aria-hidden="true" style={{ color }} />
    : <span className="skill-monogram" aria-hidden="true" style={{ color }}>{text}</span>;
}
