import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from '../Logo/Logo';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Who We Are', href: '#who-we-are' },
  { label: 'Services', href: '#services' },
  { label: 'Platform', href: '#platform' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Safety & Compliance', href: '#safety' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [signInNote, setSignInNote] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header className={`oa-nav${scrolled ? ' oa-nav--scrolled' : ''}`} id="top">
      <div className="oa-container oa-nav__inner">
        <Logo />

        <nav className="oa-nav__links" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="oa-nav__actions">
          <div className="oa-nav__signin-wrap">
            <button
              type="button"
              className="oa-nav__signin"
              onClick={() => setSignInNote((v) => !v)}
              aria-describedby="signin-note"
            >
              Sign In
            </button>
            {signInNote && (
              <span role="status" id="signin-note" className="oa-nav__signin-note">
                Client &amp; officer portal — coming soon
              </span>
            )}
          </div>
          <a href="#contact" className="oa-btn oa-btn--ghost oa-btn--sm">
            Contact Us
          </a>
          <a href="#contact" className="oa-btn oa-btn--primary oa-btn--sm">
            Join Waitlist
          </a>
        </div>

        <button
          type="button"
          className="oa-nav__burger"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div className={`oa-nav__mobile${menuOpen ? ' oa-nav__mobile--open' : ''}`}>
        <nav aria-label="Mobile">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="oa-nav__mobile-actions">
          <a href="#contact" className="oa-btn oa-btn--secondary oa-btn--block" onClick={() => setMenuOpen(false)}>
            Contact Us
          </a>
          <a href="#contact" className="oa-btn oa-btn--primary oa-btn--block" onClick={() => setMenuOpen(false)}>
            Join Waitlist
          </a>
        </div>
      </div>
    </header>
  );
}
