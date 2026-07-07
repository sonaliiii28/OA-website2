import { FileText, Route, Users2, LayoutGrid } from 'lucide-react';
import Reveal from '../Reveal/Reveal';
import './HowItWorks.css';

const STEPS = [
  {
    icon: FileText,
    title: 'Submit Request',
    copy: 'Clients provide basic information about their organization, service need, location, and preferred contact method.',
  },
  {
    icon: Route,
    title: 'Review & Route',
    copy: 'The Officers Assist team reviews the request and routes it to the right internal contact or workflow.',
  },
  {
    icon: Users2,
    title: 'Coordinate Support',
    copy: 'Qualified resources are coordinated based on the type of protection service, timing, and operational requirements.',
  },
  {
    icon: LayoutGrid,
    title: 'Manage Through the Platform',
    copy: 'As the platform expands, clients, officers, and coordinators can access role-based tools for communication, scheduling, and visibility.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="oa-section oa-how">
      <div className="oa-container">
        <Reveal className="oa-section-head oa-section-head--center">
          <span className="oa-eyebrow">How We Interact</span>
          <h2 className="oa-title">A Simple Path from Interest to Coordinated Protection</h2>
        </Reveal>

        <ol className="oa-how__steps">
          {STEPS.map(({ icon: Icon, title, copy }, i) => (
            <Reveal as="li" key={title} delay={i * 90} className="oa-how__step">
              <div className="oa-how__step-top">
                <span className="oa-how__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="oa-how__icon">
                  <Icon size={20} />
                </span>
              </div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
