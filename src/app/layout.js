import './globals.css';
import { profile } from '../data/profile';

export const metadata = {
  title: profile.name + ' | ' + profile.title,
  description: 'Web development, UI/UX design and video editing portfolio.',
  openGraph: {
    title: profile.name + ' | ' + profile.title,
    description: profile.introduction,
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
