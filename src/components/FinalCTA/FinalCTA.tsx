import Reveal from '../Reveal/Reveal';
import './FinalCTA.css';

export default function FinalCTA() {
  return (
    <section className="oa-finalcta">
      <div className="oa-finalcta__backdrop" aria-hidden="true" />
      <div className="oa-container">
        <Reveal className="oa-finalcta__inner">
          <h2>Trusted Professionals. Transparent Technology. Practical Peace of Mind.</h2>
          <p>Officers Assist is building a safer, simpler way to coordinate professional protection services.</p>
          <div className="oa-finalcta__ctas">
            <a href="#contact" className="oa-btn oa-btn--gold">
              Request Information
            </a>
            <a href="#contact" className="oa-btn oa-btn--on-dark">
              Contact Us
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
