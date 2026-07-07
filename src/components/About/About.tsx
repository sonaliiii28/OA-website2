import Reveal from '../Reveal/Reveal';
import './About.css';

const VALUES = ['Safety', 'Honesty', 'Integrity', 'Professionalism', 'Clarity', 'Compliance', 'Trust'];

export default function About() {
  return (
    <section className="oa-section oa-about">
      <div className="oa-container oa-about__inner">
        <Reveal className="oa-section-head">
          <span className="oa-eyebrow">About Officers Assist</span>
          <h2 className="oa-title">About Officers Assist</h2>
          <p className="oa-lede">
            Officers Assist brings together professional protection services and modern
            coordination technology. The company is focused on creating a safer, clearer, and
            more reliable way for clients, officers, and coordinators to work together.
          </p>
        </Reveal>

        <Reveal delay={100} className="oa-about__chips">
          {VALUES.map((v) => (
            <span key={v} className="oa-chip">
              {v}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
