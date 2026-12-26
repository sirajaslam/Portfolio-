import { profile } from '../data/profile';
import Experience from './Experience';
import Education from './Education';
import Skills from './Skills';

export default function About() {
  return (
    <section id="about">
      <div className="eyebrow">03 / ABOUT</div>
      <h2>Curiosity meets <em>creativity.</em></h2>
      <p className="lead">{profile.about}</p>
      <Experience />
      <Education />
      <Skills />
    </section>
  );
}
