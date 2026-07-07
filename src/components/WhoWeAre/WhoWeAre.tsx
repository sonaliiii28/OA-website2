import { ShieldCheck, Compass, HeartHandshake } from 'lucide-react';
import Reveal from '../Reveal/Reveal';
import './WhoWeAre.css';

const CARDS = [
  {
    icon: ShieldCheck,
    title: 'Built for Safety',
    copy: 'Every interaction should give clients confidence that the right people, process, and information are in place.',
  },
  {
    icon: Compass,
    title: 'Built for Clarity',
    copy: 'No confusing handoffs, scattered requests, or unclear communication.',
  },
  {
    icon: HeartHandshake,
    title: 'Built for Trust',
    copy: 'Professional standards, responsible coordination, and a commitment to honesty and integrity.',
  },
];

export default function WhoWeAre() {
  return (
    <section id="who-we-are" className="oa-section oa-who">
      <div className="oa-container">
        <Reveal className="oa-section-head oa-section-head--center">
          <h2 className="oa-title">Who We Are</h2>
          <p className="oa-lede">
            Officers Assist is building a trusted coordination platform for professional
            protection services. We help connect the needs of clients, coordinators, and
            qualified officers through a simple, secure, and organized workflow.
          </p>
        </Reveal>

        <div className="oa-who__grid">
          {CARDS.map(({ icon: Icon, title, copy }, i) => (
            <Reveal key={title} delay={i * 90} className="oa-who__card">
              <span className="oa-who__icon">
                <Icon size={22} />
              </span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
