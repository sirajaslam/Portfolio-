import { profile } from '../data/profile';

export default function Footer() {
  return (
    <footer>
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <a href="#home">Back to top ↑</a>
    </footer>
  );
}
