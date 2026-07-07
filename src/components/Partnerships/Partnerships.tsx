import { Handshake } from 'lucide-react';
import Reveal from '../Reveal/Reveal';
import './Partnerships.css';

export default function Partnerships() {
  return (
    <section className="oa-section oa-section--tight oa-partnerships">
      <div className="oa-container">
        <Reveal className="oa-partnerships__inner">
          <span className="oa-partnerships__icon">
            <Handshake size={22} />
          </span>
          <h2>Built for Trusted Partnerships</h2>
          <p>
            Officers Assist is preparing an external presence designed to support clients,
            officers, and coordinators with a clear and professional service experience.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
