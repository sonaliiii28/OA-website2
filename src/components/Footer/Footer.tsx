import Logo from '../Logo/Logo';
import './Footer.css';

const COLUMNS = [
  { label: 'Who We Are', href: '#who-we-are' },
  { label: 'Services', href: '#services' },
  { label: 'Platform', href: '#platform' },
  { label: 'Contact', href: '#contact' },
  { label: 'Privacy', href: '#privacy' },
  { label: 'Terms', href: '#terms' },
];

export default function Footer() {
  return (
    <footer className="oa-footer">
      <div className="oa-container oa-footer__inner">
        <div className="oa-footer__brand">
          <Logo variant="light" />
          <p>Built for the badge. Designed for clarity. Focused on protection.</p>
        </div>

        <nav className="oa-footer__links" aria-label="Footer">
          {COLUMNS.map((col) => (
            <a key={col.label} href={col.href}>
              {col.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="oa-container">
        <p className="oa-footer__copyright">© 2026 Officers Assist. All rights reserved.</p>
      </div>
    </footer>
  );
}
