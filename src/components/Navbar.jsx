'use client';

import { useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { profile } from '../data/profile';
import { gmailComposeUrl } from '../data/contact';

const links = ['Work', 'Services', 'About', 'Contact'];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header>
      <a className="brand" href="#home">{profile.name}</a>
      <button className="menu" type="button" aria-controls="main-nav"
        aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? 'Close' : 'Menu'}
      </button>
      <nav id="main-nav" className={menuOpen ? 'open' : ''} aria-label="Main navigation">
        {links.map((link) => (
          <a key={link} href={'#' + link.toLowerCase()} onClick={() => setMenuOpen(false)}>{link}</a>
        ))}
      <a className="mobile-contact" href={gmailComposeUrl} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>Let's talk <FiArrowUpRight aria-hidden="true" /></a>
      </nav>
      <a className="navcta" href={gmailComposeUrl} target="_blank" rel="noopener noreferrer">Let's talk <FiArrowUpRight aria-hidden="true" /></a>
    </header>
  );
}
