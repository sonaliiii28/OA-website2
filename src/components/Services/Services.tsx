import { ShieldCheck, Users, LayoutDashboard } from 'lucide-react';
import Reveal from '../Reveal/Reveal';
import './Services.css';

const SERVICES = [
  {
    icon: ShieldCheck,
    title: 'Guard Services',
    copy: 'Reliable officer support for businesses, properties, events, and locations that require a visible, professional security presence.',
  },
  {
    icon: Users,
    title: 'Dignitary & VIP Protection',
    copy: 'Coordinated protection support for high-profile individuals, sensitive movements, and situations where discretion and preparedness matter.',
  },
  {
    icon: LayoutDashboard,
    title: 'Software as a Service Platform',
    copy: 'A digital platform designed to simplify off-duty coordination, requests, scheduling, communication, and operational visibility.',
  },
];

export default function Services() {
  return (
    <section id="services" className="oa-section oa-services">
      <div className="oa-container">
        <Reveal className="oa-section-head oa-section-head--center">
          <span className="oa-eyebrow">What We Offer</span>
          <h2 className="oa-title">Protection Services Designed for Real-World Needs</h2>
        </Reveal>

        <div className="oa-services__grid">
          {SERVICES.map(({ icon: Icon, title, copy }, i) => (
            <Reveal key={title} delay={i * 90} className="oa-services__card">
              <span className="oa-services__icon">
                <Icon size={24} />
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
