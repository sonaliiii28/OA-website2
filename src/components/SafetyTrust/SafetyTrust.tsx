import { ShieldCheck, Lock, Signpost, HandHeart, Heart } from 'lucide-react';
import Reveal from '../Reveal/Reveal';
import './SafetyTrust.css';

const CARDS = [
  {
    icon: ShieldCheck,
    title: 'Professional Officer Network',
    copy: 'A service experience centered around trained, certified, and compliant officers.',
  },
  {
    icon: Lock,
    title: 'Secure Information Flow',
    copy: 'Intake information is handled carefully and routed only for the purpose of follow-up and service coordination.',
  },
  {
    icon: Signpost,
    title: 'Clarity at Every Step',
    copy: 'Clients should always understand what happens next and how to reach the team.',
  },
  {
    icon: HandHeart,
    title: 'Built on Integrity',
    copy: 'Honesty, professionalism, and responsible service are core to the Officers Assist brand.',
  },
  {
    icon: Heart,
    title: 'Peace of Mind',
    copy: 'The goal is simple: help people, families, teams, and communities feel protected.',
  },
];

export default function SafetyTrust() {
  return (
    <section id="safety" className="oa-section oa-safety">
      <div className="oa-safety__backdrop" aria-hidden="true" />
      <div className="oa-container oa-safety__inner">
        <Reveal className="oa-section-head oa-section-head--center">
          <span className="oa-eyebrow oa-eyebrow--light">Safety, Trust &amp; Compliance</span>
          <h2 className="oa-title oa-safety__title">Designed to Make People Feel Safe</h2>
          <p className="oa-lede oa-safety__lede">
            When someone chooses Officers Assist, they are trusting the people, the process, and
            the technology behind the service. The experience should feel professional, secure,
            and easy from the first interaction.
          </p>
        </Reveal>

        <div className="oa-safety__grid">
          {CARDS.map(({ icon: Icon, title, copy }, i) => (
            <Reveal key={title} delay={i * 80} className="oa-safety__card">
              <span className="oa-safety__icon">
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
