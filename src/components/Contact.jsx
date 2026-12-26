import { FiArrowUpRight } from 'react-icons/fi';
import { profile } from '../data/profile';
import { gmailComposeUrl, mailtoUrl } from '../data/contact';

export default function Contact() {
  const links = [['GitHub', profile.github], ['LinkedIn', profile.linkedin], ['Behance', profile.behance]];
  return (
    <section id="contact" className="contact">
      <div className="eyebrow">04 / CONTACT</div>
      <h2>Let's create<br /><em>something together.</em></h2>
      <a className="primary" href={gmailComposeUrl} target="_blank" rel="noopener noreferrer">Send an email <FiArrowUpRight aria-hidden="true" /></a>
      <p className="contact-alternative"><a href={mailtoUrl}>Use your email app instead</a></p>
      <div className="social-links">
        {links.filter(([, url]) => url).map(([name, url]) => (
          <a key={name} href={url} target="_blank" rel="noopener noreferrer">{name}</a>
        ))}
      </div>
    </section>
  );
}
